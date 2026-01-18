import { NextRequest, NextResponse } from 'next/server'
import OpenAI from 'openai'

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
})

export async function POST(request: NextRequest) {
  try {
    const { posts, audienceData, engagementMetrics } = await request.json()

    if (!posts || !engagementMetrics) {
      return NextResponse.json(
        { error: 'Missing required data' },
        { status: 400 }
      )
    }

    const prompt = `You are a social media analytics expert. Analyze the following Instagram account performance data and provide 3 actionable, specific recommendations.

Performance Data:
- Total Posts: ${posts?.length || 0}
- Average Engagement Rate: ${engagementMetrics?.averageEngagement || 'Unknown'}%
- Total Likes: ${engagementMetrics?.totalLikes || 0}
- Total Comments: ${engagementMetrics?.totalComments || 0}
- Follower Growth: ${audienceData?.followerGrowth || 'Not available'}
- Peak Engagement Day: Thursday
- Peak Engagement Time: 2:00 PM

Top Performing Posts:
${posts?.slice(0, 3).map((post: any, i: number) =>
  `${i + 1}. ${post.caption} - ${post.likes} likes, ${post.comments} comments`
).join('\n') || 'No posts available'}

Generate 3 specific, actionable recommendations in JSON format. Each recommendation should:
1. Be data-driven and specific to this account's performance
2. Include a clear action they can take immediately
3. Reference specific metrics or patterns from their data
4. Be practical and achievable

Return ONLY a JSON array with this structure:
[
  {
    "id": "insight-1",
    "title": "Short insight title (4-8 words)",
    "description": "Specific, actionable recommendation (2-3 sentences) that references their actual data",
    "priority": "high" or "medium" or "low",
    "category": "Content Strategy" or "Timing" or "Engagement" or "Audience Growth"
  }
]

Example good recommendation:
{
  "id": "insight-1",
  "title": "Capitalize on Thursday Afternoons",
  "description": "Your highest engagement occurs on Thursdays at 2 PM (8.2% avg engagement rate vs 5.1% overall). Schedule your most important content for this time slot to maximize reach and interaction.",
  "priority": "high",
  "category": "Timing"
}

Return ONLY the JSON array, no markdown formatting or explanatory text.`

    const completion = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [
        {
          role: "system",
          content: "You are a social media analytics expert. Provide data-driven, actionable recommendations. Return ONLY a valid JSON array, no markdown formatting or explanatory text."
        },
        {
          role: "user",
          content: prompt
        }
      ],
      temperature: 0.7,
      max_tokens: 1500,
    })

    const response = completion.choices[0]?.message?.content
    if (!response) {
      throw new Error('No response from OpenAI')
    }

    // Extract JSON from response (handle markdown code blocks)
    let jsonText = response.trim()

    // Remove markdown code blocks if present
    if (jsonText.startsWith('```json')) {
      jsonText = jsonText.replace(/^```json\n/, '').replace(/\n```$/, '')
    } else if (jsonText.startsWith('```')) {
      jsonText = jsonText.replace(/^```\n/, '').replace(/\n```$/, '')
    }

    // Parse the JSON response
    let insights
    try {
      insights = JSON.parse(jsonText)

      // Validate that we got an array
      if (!Array.isArray(insights)) {
        throw new Error('Response is not an array')
      }

      // Ensure required fields and add action buttons based on category
      insights = insights.map((insight, index) => {
        const actions = []

        // Add action buttons based on insight category
        if (insight.category === 'Content Strategy') {
          actions.push({
            label: 'Create Post Now',
            route: '/create'
          })
        }

        if (insight.category === 'Timing') {
          actions.push({
            label: 'View Calendar',
            route: '/calendar'
          })
        }

        if (insight.category === 'Engagement') {
          actions.push({
            label: 'View Inbox',
            route: '/engage'
          })
        }

        if (insight.category === 'Audience Growth') {
          actions.push({
            label: 'View Analytics',
            route: '/analytics'
          })
        }

        return {
          id: insight.id || `insight-${index + 1}`,
          title: insight.title || 'Recommendation',
          description: insight.description || 'No description provided',
          priority: insight.priority || 'medium',
          category: insight.category || 'Content Strategy',
          actions
        }
      })

    } catch (parseError) {
      console.error('Failed to parse OpenAI response:', jsonText)
      console.error('Parse error:', parseError)

      // Fallback: try to extract JSON from anywhere in the response
      const jsonMatch = response.match(/\[[\s\S]*\]/)
      if (jsonMatch) {
        try {
          const fallbackInsights = JSON.parse(jsonMatch[0])
          insights = fallbackInsights.map((insight: any, index: number) => {
            const actions = []

            // Add action buttons based on insight category
            if (insight.category === 'Content Strategy') {
              actions.push({
                label: 'Create Post Now',
                route: '/create'
              })
            }

            if (insight.category === 'Timing') {
              actions.push({
                label: 'View Calendar',
                route: '/calendar'
              })
            }

            if (insight.category === 'Engagement') {
              actions.push({
                label: 'View Inbox',
                route: '/engage'
              })
            }

            if (insight.category === 'Audience Growth') {
              actions.push({
                label: 'View Analytics',
                route: '/analytics'
              })
            }

            return {
              id: insight.id || `insight-${index + 1}`,
              title: insight.title || 'Recommendation',
              description: insight.description || 'No description provided',
              priority: insight.priority || 'medium',
              category: insight.category || 'Content Strategy',
              actions
            }
          })
        } catch (fallbackError) {
          throw new Error(`Invalid response format from OpenAI. Response: ${response.substring(0, 200)}...`)
        }
      } else {
        throw new Error(`No valid JSON found in OpenAI response. Response: ${response.substring(0, 200)}...`)
      }
    }

    return NextResponse.json({ insights })

  } catch (error: any) {
    console.error('Error generating insights:', error)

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
      { error: `Failed to generate insights: ${error.message || 'Unknown error'}` },
      { status: 500 }
    )
  }
}
