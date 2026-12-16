
const studyData = {
    "10": {
        "subjects": [
            "Hindi", "English", "Mathematics",
            "Science", "Social Science", "Sanskrit"
        ]
    },

    "11": {
        "Science": ["Physics", "Chemistry", "Mathematics", "Biology", "English"],
        "Commerce": ["Accountancy", "Business Studies", "Economics", "English"],
        "Arts": ["History", "Geography", "Political Science", "Economics", "English"]
    },

    "12": {
        "Science": ["Physics", "Chemistry", "Mathematics", "Biology", "English"],
        "Commerce": ["Accountancy", "Business Studies", "Economics", "English"],
        "Arts": ["History", "Geography", "Political Science", "Economics", "English"]
    },

    "computer": {
        "subjects": [
            "Computer Fundamentals", "C Language",
            "C++", "HTML", "CSS", "JavaScript",
            "MS Word", "MS Excel", "MS PowerPoint"
        ]
    }
};

const chapterData = {
    "Mathematics": ["Real Numbers", "Polynomials", "Linear Equations"],
    "Science": ["Chemical Reactions", "Life Processes", "Electricity"],
    "Physics": ["Units and Measurements", "Motion", "Laws of Motion"],
    "Chemistry": ["Some Basic Concepts", "Structure of Atom"],
    "Biology": ["The Living World", "Biological Classification"],
    "Hindi": ["गद्य खंड", "काव्य खंड", "व्याकरण"],
    "English": ["Grammar", "Reading", "Writing"],
    "C Language": ["Introduction to C", "Variables", "Data Types", "Operators"],
    "HTML": ["Introduction to HTML", "HTML Tags", "Forms"],
    "CSS": ["Introduction to CSS", "Selectors", "Colors"]
};

const resultBox = document.getElementById("notes-list");

function showItems(title, items, action) {
    resultBox.innerHTML = `
        <h2>${title}</h2>
        <div class="cards">
            ${items.map(item => `
                <div class="card">
                    <h3>${item}</h3>
                    <button data-action="${action}"
                    data-value="${item}">
                        Explore Now
                    </button>
                </div>
            `).join("")}
        </div>
        <button class="back-btn" data-action="home">
            ← Back
        </button>
    `;
    document.getElementById("results").scrollIntoView({
        behavior: "smooth"
    });
}

function openClass(className) {
    const data = studyData[className];

    if (!data) return;

    if (data.subjects) {
        showItems("Select Your Subject", data.subjects, "subject");
    } else {
        showItems("Select Your Stream", Object.keys(data), "stream");
        resultBox.dataset.className = className;
    }
}

function openSubject(subject) {
    const chapters = chapterData[subject] || [
        "Chapter 1", "Chapter 2", "Chapter 3"
    ];

    showItems(subject + " - Chapters", chapters, "chapter");
}


function openChapter(chapter) {
    const materials = {
        "Real Numbers": {
            notes: [
                "प्राकृतिक संख्याएँ: 1, 2, 3, 4 ...",
                "पूर्ण संख्याएँ: 0, 1, 2, 3 ...",
                "परिमेय संख्या: जिसे p/q के रूप में लिखा जा सके।",
                "अपरिमेय संख्या: जिसे p/q के रूप में नहीं लिखा जा सकता।",
                "यूक्लिड विभाजन प्रमेय: a = bq + r"
            ],
            mcq: [
                {
                    q: "सबसे छोटी प्राकृतिक संख्या कौन-सी है?",
                    options: ["0", "1", "2", "3"],
                    answer: "1"
                },
                {
                    q: "सबसे छोटी पूर्ण संख्या कौन-सी है?",
                    options: ["0", "1", "-1", "2"],
                    answer: "0"
                }
            ]
        }
    };

    const data = materials[chapter];

    if (!data) {
        resultBox.innerHTML = `
            <h2>${chapter}</h2>
            <p>इस Chapter के Notes जल्द जोड़े जाएँगे।</p>
            <button class="back-btn" data-action="home">
                ← Back
            </button>
        `;
        return;
    }

    resultBox.innerHTML = `
        <h2>📖 ${chapter}</h2>

        <div class="card">
            <h3>📝 Chapter Notes</h3>
            ${data.notes.map(note => `<p>${note}</p>`).join("")}
        </div>

        <div class="card">
            <h3>❓ Important MCQ</h3>
            ${data.mcq.map((q, i) => `
                <p><b>${i + 1}. ${q.q}</b></p>
                ${q.options.map(option => `<p>○ ${option}</p>`).join("")}
                <p><b>Answer: ${q.answer}</b></p>
                <hr>
            `).join("")}
        </div>

        <button class="back-btn" data-action="home">
            ← Back to Home
        </button>
    `;
}


resultBox.addEventListener("click", function(event) {
    const button = event.target.closest("button");
    if (!button) return;

    const action = button.dataset.action;
    const value = button.dataset.value;

    if (action === "home") {
        resultBox.innerHTML = "<h2>📚 Available Study Material</h2>";
    }

    if (action === "stream") {
        const className = resultBox.dataset.className;
        showItems(
            "Select Your Subject",
            studyData[className][value],
            "subject"
        );
    }

    if (action === "subject") {
        openSubject(value);
    }

    if (action === "chapter") {
        openChapter(value);
    }
});
