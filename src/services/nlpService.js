// This file simulates a call to a backend NLP service.
// It now accepts a set of asked questions to avoid repetition.

const questionBank = {
    happy: {
        keywords: ["happy", "good", "great", "wonderful", "excited", "joyful", "pleased", "amazing", "fantastic", "achievement", "good news"],
        responses: [
            {
                question: "That's wonderful to hear! What's the main reason for your happiness today?",
                suggestions: ["A personal achievement", "Good news from family/friends", "Just a beautiful day"]
            },
            {
                question: "I'm so glad you're feeling positive! What's been the highlight of your week?",
                suggestions: ["A fun social event", "Productivity at work/school", "Some relaxing 'me time'"]
            }
        ],
        score: 2
    },
    sadness: {
        keywords: ["sad", "lonely", "depressed", "miserable", "crying", "heartbroken", "empty", "down", "relationship issues"],
        responses: [
            {
                question: "I'm sorry to hear that. To help me understand, is this feeling related to a specific event or more of a general mood?",
                suggestions: ["A specific event", "It's more of a general feeling", "I'm not sure"]
            },
            {
                question: "That sounds tough. If you're comfortable sharing, what's been on your mind the most?",
                suggestions: ["Relationship issues", "Work or school stress", "Feeling lonely"]
            }
        ],
        score: -2
    },
    fear: {
        keywords: ["anxious", "worried", "nervous", "stressed", "scared", "panicking", "overwhelmed", "deadline", "financial"],
        responses: [
            {
                question: "Feeling anxious is difficult. Can you pinpoint what's causing the most worry right now?",
                suggestions: ["An upcoming deadline/event", "Financial concerns", "Health worries"]
            },
            {
                question: "I hear you. When you feel overwhelmed, what area of your life feels the most impacted?",
                suggestions: ["My work/studies", "My personal relationships", "My ability to relax"]
            }
        ],
        score: -2
    },
    anger: {
        keywords: ["angry", "mad", "furious", "irritated", "annoyed", "frustrated"],
        responses: [
            {
                question: "It's okay to feel angry. Is the frustration coming from an interaction with someone, or something else?",
                suggestions: ["An interaction with someone", "A situation I can't control", "I'm just feeling irritable"]
            }
        ],
        score: -1
    },
    critical: {
        keywords: ["kill myself", "end my life", "suicidal", "no hope", "can't go on"],
        responses: [{
            question: "It sounds like you are going through a very difficult time. Please know that help is available.",
            suggestions: []
        }],
        score: -5
    },
    neutral: {
        responses: [
            {
                question: "Thanks for sharing. Where should we focus our conversation today?",
                suggestions: ["My general mood", "A specific problem", "Something positive"]
            },
            {
                question: "I understand. Is there a particular thought or feeling you'd like to explore further?",
                suggestions: ["Let's talk about my stress", "I want to focus on goals", "Just want to talk freely"]
            }
        ]
    }
};

export const nlpService = {
    analyzeText: (text, askedQuestions) => { // Now accepts askedQuestions
        return new Promise(resolve => {
            setTimeout(() => {
                const lowerText = text.toLowerCase();
                let primaryEmotion = 'neutral';
                let highestScore = 0;

                for (const [emotion, config] of Object.entries(questionBank)) {
                    if (config.keywords && config.keywords.some(keyword => lowerText.includes(keyword))) {
                        if (Math.abs(config.score) > Math.abs(highestScore)) {
                            primaryEmotion = emotion;
                            highestScore = config.score;
                        }
                    }
                }

                // Filter out questions that have already been asked
                let availableResponses = questionBank[primaryEmotion].responses.filter(
                    response => !askedQuestions.has(response.question)
                );

                // If all questions for that emotion have been asked, fall back to neutral
                if (availableResponses.length === 0) {
                    availableResponses = questionBank.neutral.responses.filter(
                        response => !askedQuestions.has(response.question)
                    );
                }

                // If even neutral questions are used up, provide a generic fallback
                if (availableResponses.length === 0) {
                    resolve({
                        question: "Is there anything else on your mind you'd like to discuss?",
                        suggestions: ["Yes, there's something else.", "No, that's all for now."],
                        isCritical: false
                    });
                    return;
                }

                const selectedResponse = availableResponses[Math.floor(Math.random() * availableResponses.length)];

                resolve({
                    question: selectedResponse.question,
                    suggestions: selectedResponse.suggestions,
                    isCritical: primaryEmotion === 'critical'
                });

            }, 1200);
        });
    }
};
