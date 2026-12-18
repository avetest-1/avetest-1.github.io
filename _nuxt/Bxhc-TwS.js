//# allFunctionsCalledOnLoad
async function e(e){for(let t=0;t<150;t++){await new Promise(e=>setTimeout(e,2e3));let t=await e();if(t!==`wait`)return t}return`timeout`}export{e as t};