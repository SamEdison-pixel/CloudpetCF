import { FetchClient, Config } from 'coze-coding-dev-sdk';

const config = new Config();
const client = new FetchClient(config);

async function fetchYushu() {
  console.log("=".repeat(60));
  console.log("获取宇树科技官网内容");
  console.log("=".repeat(60));

  // 尝试获取宇树科技中文官网首页
  const urls = [
    'https://www.unitree.com/cn/',
    'https://www.unitree.com/cn/go2/',
    'https://www.unitree.com/cn/h1/'
  ];

  for (const url of urls) {
    console.log(`\n正在获取: ${url}`);
    try {
      const response = await client.fetch(url);
      
      if (response.status_code === 0) {
        console.log(`标题: ${response.title}`);
        console.log(`内容类型: ${response.filetype}`);
        
        // 提取文本内容
        const textContent = response.content
          .filter(item => item.type === 'text')
          .map(item => item.text)
          .join('\n');
        
        if (textContent) {
          console.log(`\n文本内容预览:\n${textContent.substring(0, 500)}...`);
        }
        
        // 提取图片
        const images = response.content
          .filter(item => item.type === 'image')
          .map(item => item.image?.display_url);
        
        if (images.length > 0) {
          console.log(`\n发现 ${images.length} 张图片`);
          images.slice(0, 5).forEach((img, i) => {
            console.log(`  图片${i+1}: ${img}`);
          });
        }
      } else {
        console.log(`获取失败: ${response.status_message}`);
      }
    } catch (error) {
      console.error(`错误: ${error.message}`);
    }
  }
}

fetchYushu();
