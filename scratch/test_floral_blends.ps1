Add-Type -AssemblyName System.Drawing

function Render-BlendPreview {
    param(
        [string]$pngPath,
        [string]$bgHex,
        [string]$outputPath,
        [float]$opacity = 0.35,
        [int]$tileW = 280,
        [int]$tileH = 280,
        [int]$outW = 840,
        [int]$outH = 400
    )

    $dest = New-Object System.Drawing.Bitmap($outW, $outH)
    $g = [System.Drawing.Graphics]::FromImage($dest)
    $g.InterpolationMode = [System.Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic

    $bgColor = [System.Drawing.ColorTranslator]::FromHtml($bgHex)
    $g.Clear($bgColor)

    $tile = [System.Drawing.Bitmap]::FromFile($pngPath)

    $cm = New-Object System.Drawing.Imaging.ColorMatrix
    $cm.Matrix33 = $opacity
    $ia = New-Object System.Drawing.Imaging.ImageAttributes
    $ia.SetColorMatrix($cm, [System.Drawing.Imaging.ColorMatrixFlag]::Default, [System.Drawing.Imaging.ColorAdjustType]::Bitmap)

    for ($y = 0; $y -lt $outH; $y += $tileH) {
        for ($x = 0; $x -lt $outW; $x += $tileW) {
            $destRect = New-Object System.Drawing.Rectangle($x, $y, $tileW, $tileH)
            $g.DrawImage($tile, $destRect, 0, 0, $tile.Width, $tile.Height, [System.Drawing.GraphicsUnit]::Pixel, $ia)
        }
    }

    $dest.Save($outputPath, [System.Drawing.Imaging.ImageFormat]::Jpeg)
    $tile.Dispose()
    $g.Dispose()
    $dest.Dispose()
    Write-Output "Rendered preview: $outputPath"
}

Render-BlendPreview -pngPath "c:\yellow-planners-fe\public\images\floral-lotus-pattern-transparent.png" -bgHex "#FFEDD8" -outputPath "C:\Users\DELL\.gemini\antigravity-ide\brain\e3b09755-94c8-4fb5-b664-13d49b31a9c8\preview_lotus_peach.jpg"
Render-BlendPreview -pngPath "c:\yellow-planners-fe\public\images\floral-lotus-pattern-transparent.png" -bgHex "#FFEEDA" -outputPath "C:\Users\DELL\.gemini\antigravity-ide\brain\e3b09755-94c8-4fb5-b664-13d49b31a9c8\preview_lotus_ivory.jpg"
Render-BlendPreview -pngPath "c:\yellow-planners-fe\public\images\floral-vines-pattern-transparent.png" -bgHex "#FFEDD8" -outputPath "C:\Users\DELL\.gemini\antigravity-ide\brain\e3b09755-94c8-4fb5-b664-13d49b31a9c8\preview_vines_peach.jpg"
Render-BlendPreview -pngPath "c:\yellow-planners-fe\public\images\floral-vines-pattern-transparent.png" -bgHex "#FFEEDA" -outputPath "C:\Users\DELL\.gemini\antigravity-ide\brain\e3b09755-94c8-4fb5-b664-13d49b31a9c8\preview_vines_ivory.jpg"
