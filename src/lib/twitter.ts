export const postTweet = async (text: string, replyToTweetId?: string) => {
  const payload = {
    text,
    ...(replyToTweetId && { reply_to_tweet_id: replyToTweetId }),
  };

  const response = await fetch(`${process.env.TWITTER_API_URL!}/post-tweet`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "x-api-key": process.env.TWITTER_API_KEY!,
    },
    body: JSON.stringify(payload),
  });

  if (!response.ok) {
    const body = await response.text().catch(() => "<no-body>");
    throw new Error(`Post tweet failed: ${response.status} — ${body}`);
  }

  const data = await response.json();
  console.log("Tweet posted successfully, ID:", data.tweetId);
  return data;
};