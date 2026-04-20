import { SearchClient, Config } from "coze-coding-dev-sdk";

const config = new Config();
const client = new SearchClient(config);

async function analyzeYushu() {
  console.log("=" .repeat(60));
  console.log("宇树科技网站分析");
  console.log("=".repeat(60));

  // 直接搜索宇树科技
  const response = await client.webSearch("宇树科技 Unitree 机器狗 官方网站", 10, true);

  if (response.summary) {
    console.log("\nAI 摘要:");
    console.log(response.summary);
  }

  console.log("\n搜索结果:");
  for (const item of response.web_items) {
    console.log(`\n${item.sort_id}. ${item.title}`);
    console.log(`   来源: ${item.site_name}`);
    console.log(`   URL: ${item.url}`);
    console.log(`   摘要: ${item.snippet.substring(0, 200)}...`);
  }
}

analyzeYushu().catch(console.error);
