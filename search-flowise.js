import ZAI from 'z-ai-web-dev-sdk';

async function searchFlowiseInfo() {
    try {
        const zai = await ZAI.create();
        
        console.log('Searching for FlowiseAI information...');
        
        const searchResult = await zai.functions.invoke("web_search", {
            query: "FlowiseAI Flowise drag and drop UI LLM orchestration platform",
            num: 10
        });
        
        console.log('Search Results:');
        console.log(JSON.stringify(searchResult, null, 2));
        
    } catch (error) {
        console.error('Error occurred:', error.message);
    }
}

searchFlowiseInfo();