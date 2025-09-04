class BlogPostPublisher {
  constructor() {
    this.observers = [];
  }
  subscribe(observer) {
    this.observers.push(observer);
  }
  unsubscribe(observer) {
    this.observers = this.observers.filter(subscriber => subscriber !== observer);
  }

  notifyObservers(data) {
    this.observers.forEach(observer => observer.onUpdate(data));
  }

  publishPost(data) {
    // some logic to publish post to the backend
    console.log('Post published:', data);
    this.notifyObservers(data,  'CREATE_EVENT');

    return data;
  }
  updatePost(data) {
    console.log('Post updated:', data.title);
    this.notifyObservers(data, 'UPDATE_EVENT');
  }
  deletePost(data) {
    if(this.notifyObservers(data, 'DELETE_EVENT')) {
      console.log('Delete post:', data);
    }
  }
}

class NotificationService {
  onUpdate(data) {
    this.notify(data);
  }
  notify(data) {
    console.log('Notifying members about new post:', data.title);

  }
}

class SitemapUpdater {
  onUpdate(data) {
    this.updateSitemap();
  }
  updateSitemap() {
    console.log('Updating sitemap');
  }
}

class CacheRefresher {
  onUpdate(data) {
    this.refresh();
  }
  refresh() {
    console.log('Refreshing cache');
  }
}

// Usage
// creation
const blogNotifier = new NotificationService();
const sitemapUpdater = new SitemapUpdater();
const cacheRefresher = new CacheRefresher();
const blogPostPublisher = new BlogPostPublisher();

// subscribing
blogPostPublisher.subscribe(blogNotifier);
blogPostPublisher.subscribe(sitemapUpdater);
blogPostPublisher.subscribe(cacheRefresher);



const blogData = blogPostPublisher.publishPost({ title: 'New Observer Pattern Post', url: '/observer-pattern' });

