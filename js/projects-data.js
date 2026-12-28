'use strict';
/* Project content shared by the Projects section and the project detail page.
   Featured projects follow the resume; descriptions of the others come from the live site.
   Add `demo: 'https://…'` to a project to show a Live demo button. */
const Projects = (() => {
    const PHOTO = (n) => `assets/projects/photos/${n}.jpg`;
    const REPO = (n) => `https://github.com/OdaiAyyad/${n}`;

    const FEATURED = [
        {
            id: 'driver-monitoring', name: 'Driver Monitoring & Traffic Sign Detection', short: 'Driver Monitoring', kind: 'Computer vision',
            line: 'Two YOLOv11 models watch the road and the driver and speak alerts. I trained the traffic-sign one.', fit: true, inViewer: true,
            big: [['96.1%', 'mAP50, traffic signs (my model)'], ['90.9%', 'mAP50, driver monitoring'], ['8.6 FPS', 'full pipeline, GTX 1650']],
            what: 'A two-model YOLOv11 road-safety system built with a teammate: one model for the road camera (I trained the traffic-sign detector) and one for the in-cabin camera, with text-to-speech alerts for real-time use. Scores come from a held-out test set and were reproduced independently on a second machine.',
            tools: [['ultralytics', 'YOLOv11'], ['opencv', 'OpenCV'], ['python', 'Python']],
            link: REPO('YOLOv11-Powered-Real-Time-Driver-Monitoring-and-Traffic-Sign-Detection-System'),
            metrics: [['Signs mAP50', 96.1], ['Signs mAP50-95', 82.2], ['Driver mAP50', 90.9], ['Driver mAP50-95', 67.6]], facts: [['2', 'models'], ['8.6 FPS', 'full pipeline on a laptop GPU'], ['Top 7', 'of 125 interns']],
            showcase: { src: 'assets/projects/driver-monitoring/tsd-demo.webp', alt: 'Traffic light detected as red, then green, with confidence scores', caption: 'The traffic-sign model on a street video: the light is read as Red, with a spoken warning, then Green. Output of the real app. Source video: Wikimedia Commons, CC0.' },
            how: [['Camera', 'In-cabin and road video, frame by frame'], ['Two YOLO11 models', 'Driver (5 classes) and traffic signs (15 classes), one model per camera'], ['Events', 'Detections become events such as "No Seatbelt"'], ['Alert rules', 'Minimum duration and cooldown, so a blink or one noisy frame never triggers'], ['Voice', 'Spoken on a background thread, so the video never pauses']],
            figures: [['assets/projects/driver-monitoring/tsd-confusion-matrix.png', 'Traffic signs, normalized confusion matrix (test split)'], ['assets/projects/driver-monitoring/dms-confusion-matrix.png', 'Driver monitoring, normalized confusion matrix (test split)']],
            limits: ['The model also boxes the tram signal in the demo, a signal type it was never trained on.', 'Red Light is the weakest traffic class (recall 0.68); Closed Eye and Cigarette recall is about 0.74.', 'Speed was measured on one laptop GPU (GTX 1650); it is not compared with other hardware.']
        },
        {
            id: 'qa-agents-platform', name: 'AI-Assisted QA Agents Platform', short: 'QA Agents Platform', kind: 'Internal tool · JO Academy',
            line: 'AI agents that write my test cases, run checks and draft bug reports. I review and decide.', fit: true, inViewer: true,
            what: 'A workspace of AI agents I built for my own QA work. Each agent takes one area, reads its requirements, writes test cases, runs checks and drafts bug reports. The agents do the preparation and the repetitive testing; I review the results and decide what is a bug.',
            tools: [['claude', 'Claude Code'], ['playwright', 'Playwright'], ['jest', 'Jest'], ['docker', 'Docker'], ['jira', 'Jira']],
            showcase: { title: 'The setup', src: 'assets/projects/qa-agents-platform/demo.svg', alt: 'Diagram: a QA engineer opens a portal that starts three kinds of agents, which follow shared rules and produce results that the engineer reviews', caption: 'A simplified diagram. It is an internal tool, so no code, screenshots or company data are shown.' },
            how: [['Read', 'The agent collects the requirements into its own knowledge base; anything unclear becomes a question, not a guess'], ['Design', 'It writes test scenarios and test cases, each traced back to a requirement'], ['Run', 'API and UI checks run as scripts; the rest are tested by hand and recorded on the same page'], ['Report', 'A failure with evidence becomes a bug draft, checked for duplicates'], ['Review', 'I check it before anything is filed']],
            limits: ['It supports a tester; it does not replace manual or exploratory testing.', 'An agent is only as good as the requirements it is given.', 'The code is private because it is built around internal systems.'],
            internal: true
        },
        {
            id: 'youtube-ai-agent', name: 'YouTube AI Agent', short: 'YouTube AI Agent', kind: 'Agentic AI',
            line: 'Paste a video link and get chapters, titles and Shorts ideas, with every quote checked.', fit: true, inViewer: true,
            big: [['54/54', 'checks passed after self-correction'], ['6', 'real videos tested'], ['20', 'automated tests']],
            what: 'Paste a YouTube link and get chapters, titles, a description, a thumbnail and Shorts ideas. The agent checks every quote and timestamp against what the video actually says, and fixes what fails.',
            tools: [['claude', 'Claude'], ['python', 'Python'], ['streamlit', 'Streamlit'], ['agents', 'AI agent']],
            metrics: [['First draft', 89], ['Self-corrected', 100]], facts: [['164 min', 'of video tested'], ['22.8 s', 'median per video'], ['54', 'checks across 6 videos'], ['20', 'automated tests']],
            showcase: { src: 'assets/projects/youtube-ai-agent/demo.webp', wide: true, alt: 'The app turning a YouTube link into a content kit with all checks passed', caption: 'A real run on an 18-minute video: the first draft failed one check, and the agent corrected it.' },
            how: [['Captions', 'Read from the YouTube link, no API key needed'], ['Draft', 'Claude writes chapters, titles, a description, thumbnail text and three Shorts'], ['Check', 'Code verifies each quote and timestamp against the captions'], ['Correct', 'Anything that fails is sent back to be fixed']],
            limits: ['The checks prove quotes, times and lengths are right, not that the writing is good.', 'Tested on 6 English videos, mostly from one educational channel.'],
            link: REPO('YouTube-AI-Agent')
        },
        {
            id: 'jira-daily-summary', name: 'n8n Jira Daily Summary', short: 'Jira Daily Summary', kind: 'Workflow automation',
            line: 'Emails me the tickets I tested and the bugs I opened on my last working day.',
            big: [['14/14', 'end-to-end scenarios passed'], ['5', 'bugs found and fixed'], ['0.18 s', '10-ticket report, local test, i5-10300H']],
            what: 'An n8n workflow that emails me what I did in Jira on my last working day: tickets I tested and bugs I opened, with links ready for the timesheet. I tested it against a simulated Jira, which exposed bugs that silently dropped tickets, and fixed them.',
            tools: [['n8n', 'n8n'], ['jira', 'Jira'], ['docker', 'Docker'], ['gmail', 'Gmail']],
            metrics: [['Before fixes', 71], ['After fixes', 100]], facts: [['14', 'end-to-end test scenarios'], ['5', 'bugs found and fixed'], ['0.18 s', 'to send a 10-ticket report in local tests'], ['60/60', 'tickets listed (was 50)']],
            showcase: { src: 'assets/projects/jira-daily-summary/demo-email.webp', alt: 'Email listing three tested tickets and two opened bugs, with links to copy into a timesheet', caption: 'The email the workflow produced in a test run. All tickets are made up.' },
            how: [['Trigger', 'Every working morning, or on demand for any date'], ['Search', 'Three Jira searches find every ticket touched since that day'], ['Check', 'Only my own comments and status changes on that day count'], ['Send', 'One email with both lists; no activity means no email']],
            limits: ['Tested against a simulated Jira with made-up tickets, not a live site.', 'On tickets with a very long history, an older action could be missed.', 'The 0.18 s (Intel i5-10300H) excludes real Jira and Gmail network delay.'],
            link: REPO('n8n-JIRA-Daily-Summary')
        }
    ];

    const more = (id, name, kind, line, what, tools, repo) => ({ id, name, kind, line, what, tools, link: REPO(repo) });
    const PY = ['python', 'Python'], NB = ['jupyter', 'Notebook'];
    const MORE = [
        Object.assign(more('qa-routing-chatbot', 'QA Routing RAG Chatbot', 'Generative AI', 'Answers from a knowledge base and escalates what it cannot answer.',
            'A support chatbot that answers from a knowledge base, sends what it cannot answer to the QA team, and declines off-topic questions. I built a test set for it, found that it missed half of the questions it should have answered, and fixed the cause.',
            [['rag', 'RAG'], ['vectordb', 'FAISS'], ['groq', 'Groq'], ['streamlit', 'Streamlit']], 'QA-Routing-RAG-Chatbot'), {
            metrics: [['Before fixes', 73.7], ['After fixes', 97.4]], facts: [['37/38', 'held-out questions correct'], ['19/20', 'reworded questions answered (was 10)'], ['10/10', 'unknown questions escalated, not guessed'], ['0.65 s', 'median per question, including the LLM API']],
            showcase: { src: 'assets/projects/qa-routing-chatbot/chat-demo.webp', wide: true, alt: 'The chatbot answering one question, sending another to the QA team and declining an off-topic one', caption: 'A real run: one answer from the knowledge base, one escalation, one polite refusal. Sample data.' },
            how: [['Classify', 'An LLM sorts the message: support, small talk or off-topic'], ['Search', 'MiniLM embeddings and FAISS find the 3 closest knowledge base entries'], ['Answer', 'The LLM answers only if one of them covers the question, and names it'], ['Escalate', 'Otherwise a ticket is logged for the QA team']],
            limits: ['The test set is small: 38 held-out questions, written for this project.', 'The knowledge base is sample data for a fictional platform.', 'Each message is handled on its own, with no conversation memory.']
        }),
        Object.assign(more('rag-exam-generator', 'RAG Question Answering & Exam Generator', 'Generative AI', 'Answers questions and writes exam questions from source material.',
            'Two Retrieval-Augmented Generation projects: one answers questions about 1,199 startups, the other uses a LangChain agent to write multiple-choice exam questions from a document. I tested both and made them say "I don\'t know" instead of making things up.',
            [['rag', 'RAG'], ['langchain', 'LangChain'], ['vectordb', 'FAISS'], ['groq', 'Groq']], 'RAG-Question-Answering'), {
            metrics: [['Right record found', 99.7], ['Answer keys confirmed', 95]], facts: [['30/30', 'questions about companies answered correctly'], ['19/20', 'exam answer keys confirmed by a second check'], ['5/5', 'off-document exam topics refused (was 0)'], ['30/30', 'made-up companies refused']],
            showcase: { src: 'assets/projects/rag-exam-generator/demo.webp', wide: true, alt: 'Three answers about companies, including one refusal, and two generated multiple-choice questions', caption: 'Real output from both projects.' },
            how: [['Embed', 'Company records and document chunks become vectors, computed locally'], ['Search', 'The closest text to the question or topic is retrieved'], ['Check', 'If it does not cover what was asked, the system says so'], ['Generate', 'The model writes the answer or the exam from that text only']],
            limits: ['One company per question; it cannot compare companies.', 'Exam answers were checked by a second model call, not by a person.', 'Tested on one dataset and one short document.']
        }),
        Object.assign(more('chatgpt-chatbot', 'Simple Chatbot over ChatGPT', 'Conversational AI', 'A history tutor that remembers the conversation.',
            'A history tutor chatbot built to learn how conversation memory works: a language model remembers nothing, so the chatbot sends the recent conversation with every question. It runs on OpenAI\'s open-weight model through Groq.',
            [['agents', 'LLM'], ['groq', 'Groq'], ['streamlit', 'Streamlit'], PY], 'Simple-Chatbot-over-ChatGPT'), {
            metrics: [['With memory', 100], ['Without memory', 35]], facts: [['20/20', 'follow-up questions answered with memory'], ['7/20', 'answered without it'], ['62%', 'fewer tokens by keeping only recent messages']],
            showcase: { src: 'assets/projects/chatgpt-chatbot/demo.webp', wide: true, alt: 'The tutor answering a question about the first king of Jordan and two follow-up questions', caption: 'A real conversation: the follow-ups only make sense because the bot remembers.' },
            how: [['Instructions', 'The model is told to act as a Jordanian history tutor'], ['Memory', 'The last 5 questions and answers are sent with each new one'], ['Reply', 'The answer is added to the conversation for next time']],
            limits: ['The model can state wrong details with confidence.', 'Anything older than the last 5 exchanges is forgotten.', 'Tested on 20 follow-up questions.']
        }),
        Object.assign(more('nlp-to-sql', 'NLP to SQL', 'Natural language processing', 'Ask a question in English, get the SQL and the answer.',
            'Ask a question about sales data in plain English and a language model writes the SQL. The query runs on a read-only database, so you see both the query and the result, and nothing can be changed.',
            [['nlp', 'NLP'], ['sql', 'SQL'], ['groq', 'Groq'], ['streamlit', 'Streamlit'], PY], 'NLP-to-SQL'), {
            metrics: [['Current version', 95], ['Earlier prompt', 80]], facts: [['19/20', 'unseen questions answered correctly'], ['9/9', 'dangerous queries blocked'], ['0.38 s', 'median time per question']],
            showcase: { src: 'assets/projects/nlp-to-sql/demo.webp', wide: true, alt: 'The app showing the SQL, a bar chart and a table for total sales per product line', caption: 'A real question: the SQL the model wrote, and its result.' },
            how: [['Describe', 'The model gets each column with its type and real example values'], ['Write', 'It replies with one SQL query, or says the data cannot answer'], ['Run', 'The database only allows reading, and a failed query gets one retry']],
            limits: ['Works on one table.', 'A vague question gets only one interpretation.', 'It can answer a question it should refuse. Tested on 20 questions.']
        }),
        Object.assign(more('books-recommendation', 'Books Recommendation System', 'Machine learning', 'Type a book you liked and get books like it.',
            'Type a book you liked, even with a spelling mistake, or describe what you are in the mood for. Every book description is turned into numbers that capture its meaning, and the closest books are suggested. It runs fully on your own computer, with no paid service.',
            [['recommend', 'Recommenders'], ['ml', 'ML'], ['streamlit', 'Streamlit'], PY], 'Books-Recommendation-System'), {
            metrics: [['Free model', 65.2], ['Paid model', 68.3]], facts: [['6,328', 'books to search'], ['65.2%', 'of the time another book by the same author is suggested'], ['200/200', 'misspelled titles still found']],
            showcase: { src: 'assets/projects/books-recommendation/demo.webp', wide: true, alt: 'The app turning the misspelled search the hobit into recommendations related to The Hobbit', caption: 'A real search with a typo: the right book is found and similar ones suggested.' },
            how: [['Read', 'Each title and description is turned into numbers that capture its meaning'], ['Find', 'The typed title is matched, even when misspelled'], ['Suggest', 'The books with the closest meaning are listed']],
            limits: ['Suggestions come from descriptions, not from what other readers liked.', 'The free model is slightly behind the paid one it replaced (65.2% against 68.3%).', 'No person rated the recommendations.']
        }),
        Object.assign(more('youtube-video-summary', 'YouTube Video Summary', 'AI productivity', 'Turns a YouTube link into the main points, in Arabic or English.',
            'Paste a YouTube link and get the main points and the full transcript, in Arabic or English. Whisper turns the speech into text and a language model summarizes it, so a long video can be read in a minute.',
            [['summary', 'Summarization'], ['groq', 'Groq'], ['streamlit', 'Streamlit'], PY], 'YouTube-Video-Summary'), {
            metrics: [['English speech', 96.1], ['Arabic speech', 88.5]], facts: [['96.1%', 'of English words transcribed correctly'], ['33 s', 'to summarize an 18 minute speech'], ['88.5%', 'of Arabic words transcribed correctly']],
            showcase: { src: 'assets/projects/youtube-video-summary/demo.webp', wide: true, alt: 'The app showing a bullet point summary of President Kennedy\'s speech at Rice University', caption: 'A real run on President Kennedy\'s 18 minute speech at Rice University.' },
            how: [['Download', 'The audio is taken from the video and cut into 10 minute pieces'], ['Transcribe', 'Whisper turns each piece into text'], ['Summarize', 'A language model writes the main points; long videos are summarized part by part']],
            limits: ['The summary can blur details, so check numbers against the transcript.', 'Accuracy was measured on 30 clear recordings per language; noisy audio will do worse.', 'The free service limits how much audio can be processed per day.']
        })
    ];

    const ALL = [...FEATURED, ...MORE];
    ALL.forEach((p) => { p.photo = PHOTO(p.id); });

    const page = (p) => `project.html?p=${p.id}`;
    const external = (href, label) => `<a class="p-btn" href="${href}" target="_blank" rel="noopener">${label}</a>`;
    const off = (label) => `<span class="p-btn off" aria-disabled="true">${label}</span>`;
    /* GitHub and live demo buttons. The internal platform gets no demo. */
    const links = (p) => {
        const github = p.link ? external(p.link, `${logo('github')}GitHub`) : off(`${logo('github')}${p.internal ? 'Private code' : 'Not public yet'}`);
        const demo = p.demo ? external(p.demo, '▶ Live demo') : '';
        return github + demo;
    };
    const tools = (p) => `<ul class="p-tools">${p.tools.map(([id, name]) => `<li>${logo(id)}${name}</li>`).join('')}</ul>`;

    return { FEATURED, MORE, ALL, page, links, tools };
})();
