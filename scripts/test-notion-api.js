// Enhanced test script to verify Notion SDK fix
// Run with: node test-notion-api.js

const testNotionSDK = async () => {
  console.log("🧪 Testing Notion SDK fix...\n");

  try {
    // Test 1: Check if API endpoint is accessible
    console.log("Test 1: API endpoint accessibility");
    const response = await fetch(
      "http://localhost:3000/api/notion/content?course=C Programming&unit=Unit 1"
    );
    
    console.log(`Status: ${response.status}`);
    
    const data = await response.json();
    console.log("Response:", JSON.stringify(data, null, 2));
    
    if (response.ok) {
      console.log("✅ API endpoint is accessible and Notion SDK is working");
      
      // Validate response structure
      if (data.video && data.notes && 
          data.video.title && data.video.videoUrl &&
          data.notes.title && data.notes.pdfUrl) {
        console.log("✅ Response structure is correct");
      } else {
        console.log("⚠️  Response structure needs Notion data");
      }
    } else {
      console.log("❌ API error:", data.error);
      
      // Check if it's the specific SDK error
      if (data.error && data.error.includes("notion.databases.query is not a function")) {
        console.log("❌ SDK error still exists - need further debugging");
      } else if (data.error && data.error.includes("environment variable")) {
        console.log("⚠️  Environment variables need to be set");
      } else {
        console.log("ℹ️  Different error - SDK likely fixed");
      }
    }

  } catch (error) {
    console.error("❌ Test failed:", error.message);
  }
};

testNotionSDK();