import { NextRequest, NextResponse } from 'next/server'
import mammoth from 'mammoth'

export const runtime = 'nodejs'

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData()
    const files = formData.getAll('files') as File[]
    const userId = formData.get('userId') as string | null

    if (!files || files.length === 0) {
      return NextResponse.json({ error: 'No files provided' }, { status: 400 })
    }
    if (files.length > 5) {
      return NextResponse.json({ error: 'Maximum 5 files allowed' }, { status: 400 })
    }
    if (!userId) {
      return NextResponse.json({ error: 'User ID is required' }, { status: 400 })
    }

    console.log(`Processing ${files.length} file(s) for upload`)

    // Process all files without strict validation - validation will happen in main route
    const processedFiles = await Promise.all(
      files.map(async (file) => {
        const fileBuffer = Buffer.from(await file.arrayBuffer())
        let extractedText = null

        // Extract text from DOCX files
        if (file.type === 'application/vnd.openxmlformats-officedocument.wordprocessingml.document' || 
            file.name.toLowerCase().endsWith('.docx')) {
          try {
            const result = await mammoth.extractRawText({ buffer: fileBuffer })
            extractedText = result.value
            console.log(`Extracted text from DOCX (${file.name}):`, extractedText.substring(0, 100) + '...')
          } catch (extractError) {
            console.error(`Failed to extract text from DOCX (${file.name}):`, extractError)
          }
        }

        // Convert to base64 for temporary storage
        const base64Data = fileBuffer.toString('base64')

        return {
          originalName: file.name,
          mimeType: file.type,
          size: file.size,
          data: base64Data,
          extractedText,
          userId
        }
      })
    )

    // Return all processed files
    return NextResponse.json({
      tempFileDataArray: processedFiles,
      fileCount: processedFiles.length,
      success: true,
    })
  } catch (error: unknown) {
    const errorMessage = error instanceof Error ? error.message : String(error)
    console.error('File processing error:', errorMessage)
    return NextResponse.json(
      {
        error: 'Internal server error during file processing',
        details: errorMessage,
      },
      { status: 500 }
    )
  }
}
