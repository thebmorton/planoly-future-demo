import { NextRequest, NextResponse } from 'next/server'
import OpenAI from 'openai'

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
})

export async function POST(request: NextRequest) {
  try {
    const { profile } = await request.json()

    if (!profile || !profile.businessName || !profile.mainOffering) {
      return NextResponse.json(
        { error: 'Business profile information is required' },
        { status: 400 }
      )
    }

    const prompt = `You are a social media strategist. Based on this business profile, suggest 3-5 content pillars that will resonate with their audience and support their goals.

Business Profile:
- Business: ${profile.businessName}
- Main Offering: ${profile.mainOffering}
- Target Customer: ${profile.targetCustomer || 'Not specified'}
- Goals: ${profile.goals?.length > 0 ? profile.goals.join(', ') : 'Not specified'}
- Challenges: ${profile.challenges?.length > 0 ? profile.challenges.join(', ') : 'Not specified'}
- Content Types: ${profile.contentTypes?.length > 0 ? profile.contentTypes.join(', ') : 'Not specified'}
- Selling: ${profile.sellingTypes?.length > 0 ? profile.sellingTypes.join(', ') : 'Not specified'}

Generate 3-5 content pillars using these guidelines:
1. Each pillar should align with business goals
2. Mix of educational, promotional, and community-building content
3. Specific to the industry and target audience
4. Each pillar should have a clear purpose

For each pillar, provide:
- name: Clear, memorable name (2-4 words)
- description: What content belongs here (1-2 sentences)
- frequency: Suggested posting frequency (e.g., "2-3x per week")
- exampleTopics: Array of 3-5 specific topic ideas

Return ONLY a JSON array with this structure:
[
  {
    "name": "Behind the Craft",
    "description": "Show your creative process and the stories behind each piece",
    "frequency": "2-3x per week",
    "exampleTopics": ["Studio setup tour", "Material sourcing", "Design inspiration"]
  }
]`

    const completion = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [
        {
          role: "system",
          content: "You are a social media strategist specializing in content pillar frameworks. Return ONLY valid JSON arrays, no markdown formatting."
        },
        {
          role: "user",
          content: prompt
        }
      ],
      temperature: 0.7,
      max_tokens: 2000,
    })

    const response = completion.choices[0]?.message?.content
    if (!response) {
      throw new Error('No response from OpenAI')
    }

    // Extract JSON from response
    let jsonText = response.trim()

    // Remove markdown code blocks if present
    if (jsonText.startsWith('```json')) {
      jsonText = jsonText.replace(/^```json\n/, '').replace(/\n```$/, '')
    } else if (jsonText.startsWith('```')) {
      jsonText = jsonText.replace(/^```\n/, '').replace(/\n```$/, '')
    }

    let pillars
    try {
      pillars = JSON.parse(jsonText)

      if (!Array.isArray(pillars)) {
        throw new Error('Response is not an array')
      }

      // Assign colors from palette
      const colors = [
        '#d1b5b6', // Berry/200
        '#dde1ec', // Cornflower/200
        '#eae4b7', // Starfruit/200
        '#ebc7be', // Tomato/200
        '#c3edd9', // Leaf/200
        '#fae5bf', // Gold/200
      ]

      pillars = pillars.map((pillar, index) => ({
        name: pillar.name || 'Content Pillar',
        description: pillar.description || '',
        frequency: pillar.frequency || '2-3x per week',
        exampleTopics: Array.isArray(pillar.exampleTopics) ? pillar.exampleTopics : [],
        color: colors[index % colors.length],
      }))

    } catch {
      // Fallback JSON extraction
      const jsonMatch = response.match(/\[[\s\S]*\]/)
      if (jsonMatch) {
        const fallbackPillars = JSON.parse(jsonMatch[0]) as Array<{
          name?: string
          description?: string
          frequency?: string
          exampleTopics?: string[]
        }>
        const colors = ['#d1b5b6', '#dde1ec', '#eae4b7', '#ebc7be', '#c3edd9', '#fae5bf']
        pillars = fallbackPillars.map((pillar, index: number) => ({
          name: pillar.name || 'Content Pillar',
          description: pillar.description || '',
          frequency: pillar.frequency || '2-3x per week',
          exampleTopics: Array.isArray(pillar.exampleTopics) ? pillar.exampleTopics : [],
          color: colors[index % colors.length],
        }))
      } else {
        throw new Error('No valid JSON found in OpenAI response')
      }
    }

    return NextResponse.json({ pillars })

  } catch (error) {
    console.error('Error generating strategy:', error)

    // Type guard for error with expected structure
    const apiError = error as {
      error?: { type?: string; code?: string }
      code?: string
      message?: string
    }

    // Handle specific OpenAI errors
    if (apiError.error?.type === 'insufficient_quota') {
      return NextResponse.json(
        { error: 'OpenAI API quota exceeded. Please try again later.' },
        { status: 429 }
      )
    }

    if (apiError.error?.type === 'invalid_api_key') {
      return NextResponse.json(
        { error: 'OpenAI API configuration error.' },
        { status: 401 }
      )
    }

    if (apiError.error?.code === 'rate_limit_exceeded') {
      return NextResponse.json(
        { error: 'Rate limit exceeded. Please wait and try again.' },
        { status: 429 }
      )
    }

    // Handle network/timeout errors
    if (apiError.code === 'ECONNRESET' || apiError.code === 'ETIMEDOUT') {
      return NextResponse.json(
        { error: 'Network timeout. Please try again.' },
        { status: 408 }
      )
    }

    return NextResponse.json(
      { error: `Failed to generate strategy: ${apiError.message || 'Unknown error'}` },
      { status: 500 }
    )
  }
}
