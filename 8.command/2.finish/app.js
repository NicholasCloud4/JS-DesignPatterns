/*
class Action {
    constructor() {
        this.history = [];
    }

    _logAction(action, details) {
        this.history.push({ action, ...details });
        console.log(`${action === 'stateChange' ? 'State changed' : 'Article saved'}:`, details);
    }
}

class ChangeArticleStateCommand extends Action {
    constructor(article) {
        super(); // Call parent constructor
        this.article = article;
    }

    execute(newState, user) {
        this._logAction('stateChange', { newState, user });
        this.article.changeState(newState);
    }
}


class SaveArticleCommand extends Action {
    constructor(article) {
        super(); // Call parent constructor
        this.article = article;
    }

    execute(newContent) {
        this._logAction('save', { oldContent: this.article.content, newContent });
        this.article.saveArticle(newContent);
    }
}
*/

















class ArticleCommand {
    constructor(article) {
        this.article = article;
        this.history = [];

    }

    changeState(newState, user) {
        this.history.push({ action:'stateChange', newState, user });
        console.log('state changed to ' + newState + ' state by user ' + user);

        this.article.changeState(newState);
    }

    save(newContent){
        this.history.push({ action: 'save', oldContent: this.article.content, newContent });
        console.log(`Article saved: "${newContent.substring(0, 20)}..."`);

        this.article.saveArticle(newContent);

    }


}


class Article {
    constructor() {
        this.state = 'draft';
    }
    changeState(newState, user) {
        this.state = newState;
    }
    saveArticle(newArticle, user) {
        this.article = newArticle;
    }
}



// Problem: add history versions, and logging to saveArticle


const article = new Article();


const articleCommand = new ArticleCommand(article);
articleCommand.changeState('review', 'Alice');
articleCommand.changeState('publish', 'Bob');

articleCommand.save('new text here', 'Bob');

console.log("Change Log:", articleCommand.history);




// article.changeState('review', 'Alice');
// article.changeState('publish', 'Bob');
//
// article.saveArticle('new text', 'Bob');
