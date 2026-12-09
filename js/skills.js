'use strict';
/* Skills section, shown as a file: resume order first, then the testing skills from the live site. */
(() => {
    const GROUPS = [
        { name: 'Development', color: 'var(--tone-dev)', list: [['Python', 'python'], ['C++', 'cplusplus'], ['FastAPI', 'fastapi'], ['Node.js', 'nodejs'], ['Git', 'git'], ['GitHub', 'github'], ['Docker', 'docker']] },
        { name: 'AI &amp; ML', color: 'var(--tone-ai)', list: [['Machine Learning', 'ml'], ['Deep Learning', 'transformers'], ['Scikit-learn', 'scikitlearn'], ['TensorFlow', 'tensorflow'], ['Keras', 'keras'], ['YOLOv11', 'ultralytics'], ['OpenCV', 'opencv']] },
        { name: 'LLMs &amp; AI Agents', color: 'var(--tone-llm)', list: [['LLM APIs', 'agents'], ['OpenAI API', 'openai'], ['Prompt Engineering', 'prompt'], ['RAG', 'rag'], ['Embeddings', 'embeddings'], ['Vector Databases', 'vectordb'], ['Transformers', 'huggingface'], ['LangChain', 'langchain'], ['LangGraph', 'langgraph'], ['Claude Code', 'claude']] },
        { name: 'QA &amp; Automation', color: 'var(--tone-qa)', list: [['Postman', 'postman'], ['Jira', 'jira'], ['n8n', 'n8n'], ['Playwright', 'playwright'], ['Jest', 'jest'], ['REST APIs', 'restapi'], ['API Testing', 'apitest'], ['Manual Testing', 'manual'], ['Regression Testing', 'regression'], ['Exploratory Testing', 'exploratory']] }
    ];
    const FILE_KEYS = ['development', 'ai_and_ml', 'llms_and_agents', 'qa_and_automation'];
    const chip = ([name, id]) => `<span class="skill">${logo(id)}${name}</span>`;

    /* Languages, listed with the skills as on the resume. */
    const languages = '<div class="row"><code class="mono" style="--c:var(--amber)">languages:</code><div class="chips"><span class="skill">Arabic · Native</span><span class="skill">English · Upper-intermediate</span></div></div>';

    document.querySelector('#skillsBody').innerHTML = `<div class="card"><header class="mono"><b>odai-ayyad / skills.yaml</b></header>${GROUPS.map((g, i) => `<div class="row"><code class="mono" style="--c:${g.color}">${FILE_KEYS[i]}:</code><div class="chips">${g.list.map(chip).join('')}</div></div>`).join('')}${languages}</div>`;
})();
