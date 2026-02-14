import * as pdfjsLib from 'pdfjs-dist'

// Configure the PDF.js worker
pdfjsLib.GlobalWorkerOptions.workerSrc = new URL(
    'pdfjs-dist/build/pdf.worker.mjs',
    import.meta.url
).toString()

export async function getPageCount(file: Blob): Promise<number> {
    const arrayBuffer = await file.arrayBuffer()
    const pdf = await pdfjsLib.getDocument({ data: arrayBuffer }).promise
    const count = pdf.numPages
    pdf.destroy()
    return count
}

export async function renderPage(
    file: Blob,
    pageNum: number,
    canvas: HTMLCanvasElement,
    scale: number = 1.0,
    fitWidth?: number
): Promise<void> {
    const arrayBuffer = await file.arrayBuffer()
    const pdf = await pdfjsLib.getDocument({ data: arrayBuffer }).promise
    const page = await pdf.getPage(pageNum)

    let viewport = page.getViewport({ scale: 1.0 })

    // If fitWidth is provided, calculate scale to fit container width
    let actualScale = scale
    if (fitWidth && fitWidth > 0) {
        actualScale = fitWidth / viewport.width
    }

    viewport = page.getViewport({ scale: actualScale })

    const context = canvas.getContext('2d')
    if (!context) {
        pdf.destroy()
        return
    }

    // High DPI support
    const dpr = window.devicePixelRatio || 1
    canvas.width = viewport.width * dpr
    canvas.height = viewport.height * dpr
    canvas.style.width = `${viewport.width}px`
    canvas.style.height = `${viewport.height}px`
    context.scale(dpr, dpr)

    await page.render({
        canvas,
        canvasContext: context,
        viewport,
    }).promise

    pdf.destroy()
}

export async function renderPageThumbnail(
    file: Blob,
    canvas: HTMLCanvasElement,
    maxWidth: number = 200
): Promise<void> {
    const arrayBuffer = await file.arrayBuffer()
    const pdf = await pdfjsLib.getDocument({ data: arrayBuffer }).promise
    const page = await pdf.getPage(1)

    const viewport = page.getViewport({ scale: 1.0 })
    const scale = maxWidth / viewport.width
    const scaledViewport = page.getViewport({ scale })

    const context = canvas.getContext('2d')
    if (!context) {
        pdf.destroy()
        return
    }

    const dpr = window.devicePixelRatio || 1
    canvas.width = scaledViewport.width * dpr
    canvas.height = scaledViewport.height * dpr
    canvas.style.width = `${scaledViewport.width}px`
    canvas.style.height = `${scaledViewport.height}px`
    context.scale(dpr, dpr)

    await page.render({
        canvas,
        canvasContext: context,
        viewport: scaledViewport,
    }).promise

    pdf.destroy()
}
