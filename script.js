// ===== 搜尋作品函式 =====

function searchPoems(keyword) {
    const results = poems.filter(function(poem) {
        return (
            poem.title.includes(keyword) ||
            poem.author.includes(keyword) ||
            poem.dynasty.includes(keyword)
        );
    });

    return results;
}

// ===== 顯示搜尋結果 =====

function displayResults(results) {
    const resultCount = document.getElementById("resultCount");
resultCount.textContent = `目前找到 ${results.length} 筆作品`;
    const resultsContainer = document.getElementById("searchResults");

    resultsContainer.innerHTML = "";

    if (results.length === 0) {
        resultsContainer.innerHTML = "<p>找不到相關作品。</p>";
        return;
    }

    results.forEach(function(poem) {
        resultsContainer.innerHTML += `
            <article class="book-card" data-title="${poem.title}">
                <p>${poem.dynasty}・${poem.category}</p>
                <h3>${poem.title}</h3>
                <p>${poem.author}</p>
                <p>${poem.content}</p>
            </article>
        `;
    });
    resultsContainer.querySelectorAll(".book-card").forEach(function(card) {
        console.log("找到作品卡片：", card.dataset.title);
    card.addEventListener("click", function() {
        const title = card.dataset.title;
        const poem = poems.find(function(item) {
    return item.title === title;
});
const detailContainer = document.getElementById("poemDetail");
detailContainer.innerHTML = `
    <h3>${poem.title}</h3>
    <p>作者：${poem.author}</p>
    <p>朝代：${poem.dynasty}</p>
    <p>類別：${poem.category}</p>
    <p>作品介紹：${poem.introduction || "暫無介紹"}</p>
    <h4>創作背景</h4>
<p>${poem.background || "暫無背景資料"}</p>
<h4>文學特色</h4>
<p>${poem.features || "暫無文學特色資料"}</p>
    <h4>作品賞析</h4>
<p>${poem.analysis || "暫無賞析"}</p>
    <h4>作品原文</h4>
<p>${poem.content}</p>
`;
console.log("你點擊的作品：", title);
    });
});
}

// ===== 啟動搜尋功能 =====

const searchButton = document.getElementById("searchButton");
const clearButton = document.getElementById("clearButton");
const dynastyFilter = document.getElementById("dynastyFilter");
const authorFilter = document.getElementById("authorFilter");
const categoryFilter = document.getElementById("categoryFilter");
const sortFilter = document.getElementById("sortFilter");
const searchInput = document.getElementById("searchInput");

// 統一搜尋與篩選功能
function updateResults() {
    const keyword = searchInput.value.trim();
    const dynasty = dynastyFilter.value;
    const filteredPoems = dynasty === ""
    ? poems
    : poems.filter(function(poem) {
        return poem.dynasty === dynasty;
    });
    const author = authorFilter.value;
    const category = categoryFilter.value;
    const sortType = sortFilter.value;
   

    const results = poems.filter(function(poem) {
        const matchesKeyword =
            poem.title.includes(keyword) ||
            poem.author.includes(keyword) ||
            poem.dynasty.includes(keyword);

        const matchesDynasty =
            dynasty === "" || poem.dynasty === dynasty;
        const matchesAuthor =
        author === "" || poem.author === author;
        const matchesCategory =
    category === "" || poem.category === category;
        return matchesKeyword && matchesDynasty && matchesAuthor && matchesCategory;
    });
results.sort(function(a, b) {
    if (sortType === "title") {
        return a.title.localeCompare(b.title, "zh-Hant");
    }

    if (sortType === "author") {
        return a.author.localeCompare(b.author, "zh-Hant");
    }

    if (sortType === "dynasty") {
        return a.dynasty.localeCompare(b.dynasty, "zh-Hant");
    }
});
    displayResults(results);
}

// 搜尋按鈕
searchButton.addEventListener("click", function() {
    updateResults();
});
// 根據朝代更新作者選單
function updateAuthorOptions() {
    const dynasty = dynastyFilter.value;

    const filteredPoems = dynasty === ""
        ? poems
        : poems.filter(function(poem) {
            return poem.dynasty === dynasty;
        });

    const authors = [...new Set(
        filteredPoems.map(function(poem) {
            return poem.author;
        })
    )];

    authorFilter.innerHTML = '<option value="">全部作者</option>';

    authors.forEach(function(author) {
        authorFilter.innerHTML += `
            <option value="${author}">${author}</option>
        `;
    });
}
// 朝代篩選
dynastyFilter.addEventListener("change", function() {
    updateAuthorOptions();
    updateResults();
});
// 作者篩選
authorFilter.addEventListener("change", function() {
    searchInput.value = "";
    updateResults();
});
// 類型篩選
categoryFilter.addEventListener("change", function() {
    updateResults();
});
sortFilter.addEventListener("change", function() {
    updateResults();
});

// 清除按鈕
clearButton.addEventListener("click", function() {
    searchInput.value = "";
    dynastyFilter.value = "";
    authorFilter.value = "";
    categoryFilter.value = "";
    updateAuthorOptions();
    displayResults(poems);
});
// 網頁載入時顯示全部作品
displayResults(poems);