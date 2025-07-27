// Simple test script to verify the scraper functionality
const axios = require('axios');

async function testScraper() {
  try {
    console.log('Testing scraper with different anime titles...\n');
    
    const testCases = [
      { title: 'Naruto', episode: 1 },
      { title: 'One Piece', episode: 1 },
      { title: 'Attack on Titan', episode: 1 },
      { title: 'Demon Slayer', episode: 1 }
    ];
    
    for (const testCase of testCases) {
      console.log(`Testing: ${testCase.title} Episode ${testCase.episode}`);
      
      try {
        const response = await axios.get(`http://localhost:3000/api/scraper?title=${encodeURIComponent(testCase.title)}&episode=${testCase.episode}`, {
          timeout: 15000
        });
        
        const data = response.data;
        console.log(`✅ Success: ${data.anime_title}`);
        console.log(`   URL: ${data.successful_url || data.url}`);
        console.log(`   Video servers: ${data.video_servers?.length || 0}`);
        console.log(`   Video sources: ${data.video_sources?.length || 0}`);
        console.log(`   Title verified: ${data.title_verified ? 'Yes' : 'No'}`);
        
      } catch (error) {
        console.log(`❌ Failed: ${error.response?.data?.error || error.message}`);
        if (error.response?.data?.tried_urls) {
          console.log(`   Tried URLs: ${error.response.data.tried_urls.length}`);
        }
      }
      
      console.log('');
    }
    
  } catch (error) {
    console.error('Test failed:', error.message);
  }
}

testScraper();
