param(
  [string]$Message = "Update math game",
  [string]$Owner = "YardenRimon",
  [string]$Repo = "beeri-math-game",
  [string]$Branch = "main"
)

$ErrorActionPreference = "Stop"
$root = Split-Path -Parent $MyInvocation.MyCommand.Path
$utf8NoBom = New-Object System.Text.UTF8Encoding($false)

function Invoke-GhJson {
  param(
    [string]$Endpoint,
    [string]$Method = "POST",
    [object]$Body
  )
  $tmpFile = [System.IO.Path]::GetTempFileName()
  try {
    $json = $Body | ConvertTo-Json -Depth 10 -Compress
    [System.IO.File]::WriteAllText($tmpFile, $json, $utf8NoBom)
    $raw = gh api --method $Method $Endpoint --input $tmpFile
    if ($LASTEXITCODE -ne 0) {
      throw "gh api failed for $Method $Endpoint"
    }
    return ($raw | ConvertFrom-Json)
  } finally {
    if (Test-Path $tmpFile) { Remove-Item $tmpFile -Force }
  }
}

$excludeNames = @(".git", "node_modules", ".DS_Store", "Thumbs.db", "desktop.ini")
$files = Get-ChildItem -Path $root -Recurse -Force -File | Where-Object {
  $rel = $_.FullName.Substring($root.Length + 1).Replace("\", "/")
  $parts = $rel.Split("/")
  $skip = $false
  foreach ($part in $parts) {
    if ($excludeNames -contains $part) { $skip = $true; break }
  }
  if ($_.Extension -eq ".zip" -or $_.Extension -eq ".log") { $skip = $true }
  -not $skip
}

if (-not $files -or $files.Count -eq 0) {
  throw "No files found to deploy."
}

Write-Host "Deploying $($files.Count) files to $Owner/$Repo ($Branch)..." -ForegroundColor Cyan

# Get current branch head commit (if branch exists)
$parentSha = $null
try {
  $refJson = gh api "repos/$Owner/$Repo/git/ref/heads/$Branch" 2>$null
  if ($LASTEXITCODE -eq 0 -and $refJson) {
    $parentSha = ($refJson | ConvertFrom-Json).object.sha
  }
} catch {
  $parentSha = $null
}

# Upload each file as a git blob
$treeEntries = @()
foreach ($file in $files) {
  $relPath = $file.FullName.Substring($root.Length + 1).Replace("\", "/")
  $bytes = [System.IO.File]::ReadAllBytes($file.FullName)
  $b64 = [Convert]::ToBase64String($bytes)

  $blob = Invoke-GhJson -Endpoint "repos/$Owner/$Repo/git/blobs" -Method "POST" -Body @{
    content  = $b64
    encoding = "base64"
  }

  $treeEntries += @{
    path = $relPath
    mode = "100644"
    type = "blob"
    sha  = $blob.sha
  }
  Write-Host "  + $relPath"
}

# Create tree
$tree = Invoke-GhJson -Endpoint "repos/$Owner/$Repo/git/trees" -Method "POST" -Body @{
  tree = $treeEntries
}

# Create commit
$commitBody = @{
  message = $Message
  tree    = $tree.sha
}
if ($parentSha) {
  $commitBody.parents = @($parentSha)
}

$commit = Invoke-GhJson -Endpoint "repos/$Owner/$Repo/git/commits" -Method "POST" -Body $commitBody

# Update or create branch reference
if ($parentSha) {
  Invoke-GhJson -Endpoint "repos/$Owner/$Repo/git/refs/heads/$Branch" -Method "PATCH" -Body @{
    sha   = $commit.sha
    force = $false
  } | Out-Null
} else {
  Invoke-GhJson -Endpoint "repos/$Owner/$Repo/git/refs" -Method "POST" -Body @{
    ref = "refs/heads/$Branch"
    sha = $commit.sha
  } | Out-Null
}

Write-Host "Deployed commit $($commit.sha.Substring(0,7)) successfully!" -ForegroundColor Green
Write-Host "Live URL: https://$($Owner.ToLower()).github.io/$Repo/" -ForegroundColor Yellow
