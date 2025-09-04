class BlogPostPublisher {
    publishPost(data) {
        // some logic to publish post to the backend
        console.log('Post published:', data.title);
        return data;
    }
    updatePost(data) {
        console.log('Post updated:', data.title);
    }
}

class NotificationService {
    notify(data) {
        console.log('Notifying members about new post:', data.title);
    }
}

class SitemapUpdater {
    updateSitemap() {
        console.log('Updating sitemap');
    }
}

class CacheRefresher {
    refresh() {
        console.log('Refreshing cache');
    }
}

// Usage
const blogPostPublisher = new BlogPostPublisher();
const blogData = blogPostPublisher.publishPost({ title: 'New Observer Pattern Post', url: '/observer-pattern' });

const blogNotifier = new NotificationService();
const sitemapUpdater = new SitemapUpdater();
const cacheRefresher = new CacheRefresher();

blogNotifier.notify(blogData);
sitemapUpdater.updateSitemap();
cacheRefresher.refresh();

