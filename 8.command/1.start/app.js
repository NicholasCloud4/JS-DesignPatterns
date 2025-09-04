class Article {
    constructor() {
        this.state = 'draft';
        this.history = [];
    }

    changeState(newState, user) {
        this.history.push({ action:'stateChange', newState, user });
        console.log('state changed to ' + this.state);

        this.state = newState;
    }

    saveArticle(newArticle) {
        this.article = newArticle;
    }
}



// Problem: add history versions, and logging to saveArticle


const article = new Article();
article.changeState('review', 'Alice');
article.changeState('publish', 'Bob');

article.saveArticle('new text');

console.log("Change Log:", article.history);
