Move-Item -Path "assets\images\*" -Destination "." -Force

$files = Get-ChildItem -Path "." -Include *.html, *.css, *.js -Recurse -File
foreach ($f in $files) {
    $content = Get-Content $f.FullName -Raw -Encoding UTF8
    if ($content -match "assets/images/") {
        $content = $content -replace "assets/images/", ""
        Set-Content $f.FullName -Value $content -Encoding UTF8
    }
}
Write-Host "Completed!"
