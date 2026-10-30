Add-Type -AssemblyName System.Drawing

function Create-CleanReliefPattern {
    param(
        [string]$inputPath,
        [string]$outputPath,
        [int]$blurRadius = 12,
        [float]$alphaMultiplier = 3.5
    )

    $src = [System.Drawing.Bitmap]::FromFile($inputPath)
    $w = $src.Width
    $h = $src.Height

    # 1. Compute grayscale array
    $lum = New-Object 'int[,]' $w, $h
    for ($y = 0; $y -lt $h; $y++) {
        for ($x = 0; $x -lt $w; $x++) {
            $p = $src.GetPixel($x, $y)
            $lum[$x, $y] = [int](0.299 * $p.R + 0.587 * $p.G + 0.114 * $p.B)
        }
    }

    # 2. Local background estimator (sample average in local window to cancel out wide lighting gradients)
    # Using a 32px step grid for speed
    $dest = New-Object System.Drawing.Bitmap($w, $h, [System.Drawing.Imaging.PixelFormat]::Format32bppArgb)

    for ($y = 0; $y -lt $h; $y++) {
        for ($x = 0; $x -lt $w; $x++) {
            $val = $lum[$x, $y]
            $p = $src.GetPixel($x, $y)

            # Check neighbors to detect relief edges vs flat background
            # If all 4 cardinal neighbors (8px away) have similar luminance, it's flat background
            $step = 10
            $x0 = [Math]::Max(0, $x - $step)
            $x1 = [Math]::Min($w - 1, $x + $step)
            $y0 = [Math]::Max(0, $y - $step)
            $y1 = [Math]::Min($h - 1, $y + $step)

            $localMax = [Math]::Max([Math]::Max($lum[$x0, $y], $lum[$x1, $y]), [Math]::Max($lum[$x, $y0], $lum[$x, $y1]))
            $diff = $localMax - $val

            # Also check absolute luminance - flat background is > 238
            if ($diff -lt 5 -and $val -gt 232) {
                # Flat background - completely transparent!
                $dest.SetPixel($x, $y, [System.Drawing.Color]::FromArgb(0, 0, 0, 0))
            } elseif ($diff -ge 5) {
                # Shadow/edge relief!
                $alpha = [Math]::Min(255, [int]($diff * $alphaMultiplier))
                $r = [Math]::Max(0, [int]($p.R * 0.40))
                $g = [Math]::Max(0, [int]($p.G * 0.35))
                $b = [Math]::Max(0, [int]($p.B * 0.30))
                $dest.SetPixel($x, $y, [System.Drawing.Color]::FromArgb($alpha, $r, $g, $b))
            } else {
                $dest.SetPixel($x, $y, [System.Drawing.Color]::FromArgb(0, 0, 0, 0))
            }
        }
    }

    $dest.Save($outputPath, [System.Drawing.Imaging.ImageFormat]::Png)
    $src.Dispose()
    $dest.Dispose()
    Write-Output "Extracted clean relief to: $outputPath"
}

Create-CleanReliefPattern -inputPath "C:\Users\DELL\.gemini\antigravity-ide\brain\e3b09755-94c8-4fb5-b664-13d49b31a9c8\floral_relief_pattern_1793347071664.jpg" -outputPath "c:\yellow-planners-fe\public\images\floral-lotus-clean.png"
Create-CleanReliefPattern -inputPath "C:\Users\DELL\.gemini\antigravity-ide\brain\e3b09755-94c8-4fb5-b664-13d49b31a9c8\delicate_floral_pattern_1793347094091.jpg" -outputPath "c:\yellow-planners-fe\public\images\floral-vines-clean.png"
