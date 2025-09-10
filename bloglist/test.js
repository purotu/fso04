const { totalLikes, favoriteBlog, mostBlogs, mostLikes } = require('./utils/list_helper')

const blogs = [
  {
    title: 'Blog 1',
    author: 'Author 1',
    url: 'https://example.com/blog1',
    likes: 52
  },
  {
    title: 'Blog 2',
    author: 'Author 2',
    url: 'https://example.com/blog2',
    likes: 10
  },
  {
    title: 'Blog 3',
    author: 'Author 3',
    url: 'https://example.com/blog3',
    likes: 7
  },
  {
    title: 'Blog 4',
    author: 'Author 2',
    url: 'https://example.com/blog4',
    likes: 12
  }
]

console.log(totalLikes(blogs));
console.log(favoriteBlog(blogs));
console.log('mostBlogs(blogs)', mostBlogs(blogs));
console.log('mostLikes(blogs)', mostLikes(blogs));