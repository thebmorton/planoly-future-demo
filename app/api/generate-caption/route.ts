import { NextRequest, NextResponse } from 'next/server'
import OpenAI from 'openai'

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
})

export async function POST(request: NextRequest) {
  try {
    const { pillarName, pillarDescription, existingCaption, profile } = await request.json()

    if (!pillarName) {
      return NextResponse.json(
        { error: 'Content pillar information is required' },
        { status: 400 }
      )
    }

    const prompt = `You are a social media content creator for ${profile?.businessName || 'a business'}.

Content Pillar: ${pillarName}
${pillarDescription ? `Description: ${pillarDescription}` : ''}
${existingCaption ? `Current Caption: ${existingCaption}` : ''}
${profile?.targetCustomer ? `Target Audience: ${profile.targetCustomer}` : ''}
${profile?.mainOffering ? `Business Focus: ${profile.mainOffering}` : ''}

Generate a compelling Instagram caption that:
1. Aligns with the "${pillarName}" content pillar theme
2. Engages the target audience authentically
3. Has a strong hook in the first line
4. Is 2-4 sentences long (Instagram best practice)
5. Ends with a conversation-starting question or call-to-action
6. Uses a warm, relatable tone (not overly salesy)

${existingCaption ? 'Improve and refine the existing caption.' : 'Create a fresh, engaging caption.'}

Return ONLY the caption text, no additional formatting, quotes, or explanations.`

    const completion = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [
        {
          role: "system",
          content: "You are an expert Instagram content creator. Write engaging, authentic captions that drive engagement. Return ONLY the caption text, no markdown or additional formatting."
        },
        {
          role: "user",
          content: prompt
        }
      ],
      temperature: 0.8,
      max_tokens: 500,
    })

    const response = completion.choices[0]?.message?.content
    if (!response) {
      throw new Error('No response from OpenAI')
    }

    // Clean up the response
    let caption = response.trim()

    // Remove quotes if AI wrapped the caption in them
    if ((caption.startsWith('"') && caption.endsWith('"')) ||
        (caption.startsWith("'") && caption.endsWith("'"))) {
      caption = caption.slice(1, -1)
    }

    // Remove markdown code blocks if present
    if (caption.startsWith('```')) {
      caption = caption.replace(/^```[a-z]*\n/, '').replace(/\n```$/, '').trim()
    }

    return NextResponse.json({ caption })

  } catch (error: any) {
    console.error('Error generating caption:', error)

    // Handle specific OpenAI errors
    if (error.error?.type === 'insufficient_quota') {
      return NextResponse.json(
        { error: 'OpenAI API quota exceeded. Please try again later.' },
        { status: 429 }
      )
    }

    if (error.error?.type === 'invalid_api_key') {
      return NextResponse.json(
        { error: 'OpenAI API configuration error.' },
        { status: 401 }
      )
    }

    if (error.error?.code === 'rate_limit_exceeded') {
      return NextResponse.json(
        { error: 'Rate limit exceeded. Please wait and try again.' },
        { status: 429 }
      )
    }

    // Handle network/timeout errors
    if (error.code === 'ECONNRESET' || error.code === 'ETIMEDOUT') {
      return NextResponse.json(
        { error: 'Network timeout. Please try again.' },
        { status: 408 }
      )
    }

    return NextResponse.json(
      { error: `Failed to generate caption: ${error.message || 'Unknown error'}` },
      { status: 500 }
    )
  }
}
