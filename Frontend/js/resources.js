// Current Search
let currentSkill = "";
let resourcesFound;

// All Learning Resources
const resources = {
    html: [
        {
            title: "HTML & CSS Full Course",
            type: "YouTube Course",
            description: "Complete HTML and CSS beginner to advanced course.",
            icon: "fab fa-youtube",
            button: "Watch Now",
            link: "https://www.youtube.com/watch?v=mU6anWqZJcc"
        },
        {
            title: "MDN HTML Documentation",
            type: "Documentation",
            description: "Official HTML documentation from Mozilla.",
            icon: "fas fa-book",
            button: "Open Docs",
            link: "https://developer.mozilla.org/en-US/docs/Web/HTML"
        }
    ],

    css: [
        {
            title: "CSS Complete Course",
            type: "YouTube Course",
            description: "Learn CSS including Flexbox, Grid and Responsive Design.",
            icon: "fab fa-youtube",
            button: "Watch Now",
            link: "https://www.youtube.com/watch?v=OXGznpKZ_sA"
        },
        {
            title: "CSS Tricks",
            type: "Learning Website",
            description: "CSS guides, examples and tips.",
            icon: "fas fa-globe",
            button: "Explore",
            link: "https://css-tricks.com/"
        }
    ],

    javascript: [
        {
            title: "JavaScript Full Course",
            type: "YouTube Course",
            description: "Complete JavaScript programming course.",
            icon: "fab fa-youtube",
            button: "Watch Now",
            link: "https://www.youtube.com/watch?v=PkZNo7MFNFg"
        },
        {
            title: "JavaScript.info",
            type: "Documentation",
            description: "Modern JavaScript tutorial.",
            icon: "fas fa-book",
            button: "Read",
            link: "https://javascript.info/"
        }
    ],

    python: [
        {
            title: "Python Full Course",
            type: "YouTube Course",
            description: "Python programming from beginner to advanced.",
            icon: "fab fa-python",
            button: "Watch Now",
            link: "https://www.youtube.com/watch?v=rfscVS0vtbw"
        },
        {
            title: "Python Official Documentation",
            type: "Documentation",
            description: "Official Python documentation.",
            icon: "fas fa-book",
            button: "Open Docs",
            link: "https://docs.python.org/3/"
        }
    ],

    java: [
        {
            title: "Java Programming Course",
            type: "YouTube Course",
            description: "Complete Java programming tutorial.",
            icon: "fab fa-java",
            button: "Watch Now",
            link: "https://www.youtube.com/watch?v=eIrMbAQSU34"
        },
        {
            title: "Java Documentation",
            type: "Documentation",
            description: "Official Java documentation.",
            icon: "fas fa-book",
            button: "Read",
            link: "https://docs.oracle.com/en/java/"
        }
    ],

     react: [
        {
            title: "React JS Complete Course",
            type: "YouTube Course",
            description: "Learn React components, hooks and modern frontend development.",
            icon: "fab fa-react",
            button: "Watch Now",
            link: "https://www.youtube.com/watch?v=bMknfKXIFA8"
        },
        {
            title: "React Official Documentation",
            type: "Documentation",
            description: "Official React learning resources.",
            icon: "fas fa-book",
            button: "Open Docs",
            link: "https://react.dev/"
        }
    ],

    nodejs: [
        {
            title: "Node.js Complete Course",
            type: "YouTube Course",
            description: "Learn backend development using Node.js.",
            icon: "fab fa-node-js",
            button: "Watch Now",
            link: "https://www.youtube.com/watch?v=Oe421EPjeBE"
        },
        {
            title: "Node.js Documentation",
            type: "Documentation",
            description: "Official Node.js documentation.",
            icon: "fas fa-book",
            button: "Open Docs",
            link: "https://nodejs.org/docs/latest/api/"
        }
    ],

    mongodb: [
        {
            title: "MongoDB Complete Course",
            type: "YouTube Course",
            description: "Learn MongoDB database from basics.",
            icon: "fas fa-database",
            button: "Watch Now",
            link: "https://www.youtube.com/watch?v=c2M-rlkkT5o"
        },
        {
            title: "MongoDB University",
            type: "Learning Platform",
            description: "Free MongoDB official courses.",
            icon: "fas fa-graduation-cap",
            button: "Learn",
            link: "https://learn.mongodb.com/"
        }
    ],

    sql: [
        {
            title: "SQL Full Course",
            type: "YouTube Course",
            description: "Learn SQL queries and database concepts.",
            icon: "fas fa-database",
            button: "Watch Now",
            link: "https://www.youtube.com/watch?v=HXV3zeQKqGY"
        },
        {
            title: "SQLBolt",
            type: "Practice Website",
            description: "Interactive SQL practice exercises.",
            icon: "fas fa-laptop-code",
            button: "Practice",
            link: "https://sqlbolt.com/"
        }
    ],

    git: [
        {
            title: "Git & GitHub Complete Course",
            type: "YouTube Course",
            description: "Learn version control with Git and GitHub.",
            icon: "fab fa-github",
            button: "Watch Now",
            link: "https://www.youtube.com/watch?v=RGOj5yH7evk"
        },
        {
            title: "Git Documentation",
            type: "Documentation",
            description: "Official Git documentation.",
            icon: "fas fa-book",
            button: "Read",
            link: "https://git-scm.com/doc"
        }
    ],

    github: [
        {
            title: "GitHub Skills",
            type: "Practice Platform",
            description: "Learn GitHub through interactive exercises.",
            icon: "fab fa-github",
            button: "Start",
            link: "https://skills.github.com/"
        }
    ],

    docker: [
        {
            title: "Docker Beginner Course",
            type: "YouTube Course",
            description: "Learn containers and Docker basics.",
            icon: "fab fa-docker",
            button: "Watch Now",
            link: "https://www.youtube.com/watch?v=fqMOX6JJhGo"
        },
        {
            title: "Docker Documentation",
            type: "Documentation",
            description: "Official Docker documentation.",
            icon: "fas fa-book",
            button: "Open Docs",
            link: "https://docs.docker.com/"
        }
    ],

    cpp: [
        {
            title: "C++ Programming Course",
            type: "YouTube Course",
            description: "Learn C++ programming fundamentals.",
            icon: "fas fa-code",
            button: "Watch Now",
            link: "https://www.youtube.com/watch?v=vLnPwxZdW4Y"
        }
    ],

        c: [
        {
            title: "C Programming Course",
            type: "YouTube Course",
            description: "Learn C programming from basics to advanced.",
            icon: "fas fa-code",
            button: "Watch Now",
            link: "https://www.youtube.com/watch?v=KJgsSFOSQv0"
        },
        {
            title: "C Programming Notes",
            type: "Documentation",
            description: "C language concepts and examples.",
            icon: "fas fa-book",
            button: "Read",
            link: "https://www.geeksforgeeks.org/c-programming-language/"
        }
    ],

    excel: [
        {
            title: "Microsoft Excel Complete Course",
            type: "YouTube Course",
            description: "Learn Excel formulas, charts and data analysis.",
            icon: "fas fa-file-excel",
            button: "Watch Now",
            link: "https://www.youtube.com/watch?v=Vl0H-qTclOg"
        },
        {
            title: "Excel Training",
            type: "Learning Website",
            description: "Free Excel tutorials and exercises.",
            icon: "fas fa-globe",
            button: "Learn",
            link: "https://support.microsoft.com/en-us/excel"
        }
    ],

    powerbi: [
        {
            title: "Power BI Full Course",
            type: "YouTube Course",
            description: "Learn dashboards and data visualization using Power BI.",
            icon: "fas fa-chart-bar",
            button: "Watch Now",
            link: "https://www.youtube.com/watch?v=AGrl-H87pRU"
        },
        {
            title: "Microsoft Power BI Learning",
            type: "Documentation",
            description: "Official Power BI learning resources.",
            icon: "fas fa-book",
            button: "Open",
            link: "https://learn.microsoft.com/en-us/training/powerplatform/power-bi/"
        }
    ],

    tableau: [
        {
            title: "Tableau Beginner Course",
            type: "YouTube Course",
            description: "Learn data visualization with Tableau.",
            icon: "fas fa-chart-line",
            button: "Watch Now",
            link: "https://www.youtube.com/results?search_query=tableau+beginner+course"
        },
        {
            title: "Tableau Learning",
            type: "Documentation",
            description: "Official Tableau training resources.",
            icon: "fas fa-book",
            button: "Learn",
            link: "https://www.tableau.com/learn"
        }
    ],

    figma: [
        {
            title: "Figma UI UX Design Course",
            type: "YouTube Course",
            description: "Learn interface design using Figma.",
            icon: "fab fa-figma",
            button: "Watch Now",
            link: "https://www.youtube.com/results?search_query=figma+ui+ux+course"
        },
        {
            title: "Figma Community",
            type: "Practice Platform",
            description: "Explore designs and templates.",
            icon: "fas fa-palette",
            button: "Explore",
            link: "https://www.figma.com/community/"
        }
    ],

    photoshop: [
        {
            title: "Photoshop Beginner Course",
            type: "YouTube Course",
            description: "Learn photo editing and graphic design.",
            icon: "fas fa-image",
            button: "Watch Now",
            link: "https://www.youtube.com/results?search_query=photoshop+beginner+course"
        }
    ],

    ai: [
        {
            title: "Artificial Intelligence Course",
            type: "YouTube Course",
            description: "Introduction to Artificial Intelligence concepts.",
            icon: "fas fa-robot",
            button: "Watch Now",
            link: "https://www.youtube.com/results?search_query=artificial+intelligence+course"
        },
        {
            title: "AI Learning Resources",
            type: "Documentation",
            description: "Learn AI fundamentals and applications.",
            icon: "fas fa-book",
            button: "Explore",
            link: "https://ai.google/education/"
        }
    ],

    machinelearning: [
        {
            title: "Machine Learning Course",
            type: "YouTube Course",
            description: "Learn ML algorithms and practical projects.",
            icon: "fas fa-brain",
            button: "Watch Now",
            link: "https://www.youtube.com/results?search_query=machine+learning+course"
        }
    ],

        cybersecurity: [
        {
            title: "Cyber Security Full Course",
            type: "YouTube Course",
            description: "Learn cybersecurity fundamentals and ethical hacking.",
            icon: "fas fa-shield-alt",
            button: "Watch Now",
            link: "https://www.youtube.com/results?search_query=cyber+security+full+course"
        },
        {
            title: "Cyber Security Basics",
            type: "Learning Platform",
            description: "Beginner friendly cybersecurity resources.",
            icon: "fas fa-book",
            button: "Explore",
            link: "https://www.coursera.org/browse/computer-science/cybersecurity"
        }
    ],

    android: [
        {
            title: "Android Development Course",
            type: "YouTube Course",
            description: "Learn Android app development using Kotlin.",
            icon: "fab fa-android",
            button: "Watch Now",
            link: "https://www.youtube.com/results?search_query=android+development+course"
        },
        {
            title: "Android Developers Documentation",
            type: "Documentation",
            description: "Official Android development resources.",
            icon: "fas fa-book",
            button: "Open Docs",
            link: "https://developer.android.com/"
        }
    ],

    flutter: [
        {
            title: "Flutter Development Course",
            type: "YouTube Course",
            description: "Learn mobile app development using Flutter.",
            icon: "fas fa-mobile-alt",
            button: "Watch Now",
            link: "https://www.youtube.com/results?search_query=flutter+development+course"
        },
        {
            title: "Flutter Documentation",
            type: "Documentation",
            description: "Official Flutter documentation.",
            icon: "fas fa-book",
            button: "Open Docs",
            link: "https://docs.flutter.dev/"
        }
    ],

    php: [
        {
            title: "PHP Complete Course",
            type: "YouTube Course",
            description: "Learn PHP web development basics.",
            icon: "fab fa-php",
            button: "Watch Now",
            link: "https://www.youtube.com/results?search_query=php+complete+course"
        },
        {
            title: "PHP Documentation",
            type: "Documentation",
            description: "Official PHP documentation.",
            icon: "fas fa-book",
            button: "Open Docs",
            link: "https://www.php.net/docs.php"
        }
    ],

    dsa: [
        {
            title: "Data Structures & Algorithms",
            type: "YouTube Course",
            description: "Learn DSA concepts for coding interviews.",
            icon: "fas fa-project-diagram",
            button: "Watch Now",
            link: "https://www.youtube.com/results?search_query=data+structures+and+algorithms+course"
        },
        {
            title: "LeetCode Practice",
            type: "Practice Website",
            description: "Practice DSA coding problems.",
            icon: "fas fa-code",
            button: "Practice",
            link: "https://leetcode.com/"
        }
    ],

    dataanalytics: [
        {
            title: "Data Analytics Course",
            type: "YouTube Course",
            description: "Learn data analysis using Python, SQL and visualization.",
            icon: "fas fa-chart-bar",
            button: "Watch Now",
            link: "https://www.youtube.com/results?search_query=data+analytics+course"
        }
    ],

    aws: [
        {
            title: "AWS Cloud Practitioner Course",
            type: "YouTube Course",
            description: "Learn cloud computing and AWS basics.",
            icon: "fab fa-aws",
            button: "Watch Now",
            link: "https://www.youtube.com/results?search_query=aws+cloud+practitioner+course"
        },
        {
            title: "AWS Training",
            type: "Official Learning",
            description: "Official AWS training resources.",
            icon: "fas fa-cloud",
            button: "Explore",
            link: "https://aws.amazon.com/training/"
        }
    ],

    linux: [
        {
            title: "Linux Beginner Course",
            type: "YouTube Course",
            description: "Learn Linux commands and operating system basics.",
            icon: "fab fa-linux",
            button: "Watch Now",
            link: "https://www.youtube.com/results?search_query=linux+beginner+course"
        }
    ]

};
// Elements
const resourceContainer = document.getElementById("resourceContent");
const searchInput = document.getElementById("searchInput");
const clearSearch = document.getElementById("clearSearch");
const searchResultInfo = document.getElementById("searchResultInfo");
// Display Resources
function displayResources(data) {
    resourceContainer.innerHTML = "";

    if (data.length === 0) {
        resourceContainer.innerHTML = `
            <div class="resource-card">
                <i class="fas fa-search"></i>
               <h3>No Resources Found</h3>
                <p>Try searching another skill.</p>
            </div>
        `;
        return;
    }

    data.forEach(resource => {
        resourceContainer.innerHTML += `
            <div class="resource-card">
                <i class="${resource.icon}"></i>
                <h3>${resource.title}</h3>
                <p>
                    <strong>${resource.type}</strong>
                </p>
                <p>
                    ${resource.description}
                </p>
                <a 
                    href="${resource.link}" 
                    target="_blank"
                    class="resource-btn">

                    ${resource.button}

                </a>
            </div>
        `;
    });
}

// Smart Search Functionality
searchInput.addEventListener("keyup", () => {
    const keyword = searchInput.value.toLowerCase().trim();
    let results = [];
    if (keyword === "") {
        searchResultInfo.innerHTML = "";
        resourceContainer.innerHTML = `
            <div class="resource-card">
                <i class="fas fa-graduation-cap"></i>
                <h3>Search Any Skill</h3>
                <p>
                    Find resources for Java, React, Python, AI, Design and more.
                </p>
            </div>
        `;
        return;
    }
    Object.keys(resources).forEach(skill => {
        if (skill.includes(keyword)) {
            results = results.concat(resources[skill]);
        }
    });
    resourcesFound = results;
    searchResultInfo.innerHTML = 
 `${results.length} resources found for "${keyword}"`;
   displayResources(results);
});

// Initial Resource Message
resourceContainer.innerHTML = `
    <div class="resource-card">
        <i class="fas fa-graduation-cap"></i>
        <h3>Search Any Skill</h3>
        <p>
            Find resources for Java, React, Python, AI, Design and more.
        </p>
    </div>
`;
// Clear Search Button
clearSearch.addEventListener("click", () => {
    searchInput.value = "";
    searchResultInfo.innerHTML = "";
    resourceContainer.innerHTML = `
        <div class="resource-card">
            <i class="fas fa-graduation-cap"></i>
            <h3>Search Any Skill</h3>
            <p>
                Find resources for Java, React, Python, AI, Design and more.
            </p>
        </div>
    `;
});
   // Logout Button
document.getElementById("logoutBtn").addEventListener("click", () => {
    localStorage.removeItem("token");
    window.location.href = "login.html";
});