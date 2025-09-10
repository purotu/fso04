
const dummy = (blogs) => {
  return 1
}

const totalLikes = (blogs) => {
  return blogs.reduce((sum, blog) => sum + blog.likes, 0)
}

const favoriteBlog = (blogs) => {
  return blogs.reduce((prev, curr) => {
    return (prev.likes > curr.likes) ? prev : curr
  })
}

const _ = require('lodash')


// 4.6*
// Returns the author with the most blogs and the number of blogs they have.
// Uses lodash to count blogs per author and find the author with the highest count.
const mostBlogs = (blogs) => {

  // Check if the list is empty
  if (_.isEmpty(blogs)) {
    return { author: null, blogs: 0 }
  }

  // Count the number of blogs for each author
  const authorBlogCount = _.countBy(blogs, 'author')

  // Find the author with the most blogs
  const mostBlogAuthor = _.maxBy(Object.keys(authorBlogCount), author => authorBlogCount[author])
  
  return {
    author: mostBlogAuthor,
    blogs: authorBlogCount[mostBlogAuthor]
  }
}

// 4.7*
// Returns the author with the most likes and the number of likes they have.
// Uses lodash to count likes per author and find the author with the highest count.
const mostLikes = (blogs) => {

  // Check if the list is empty
  if (_.isEmpty(blogs)) {
    return { author: null, likes: 0 }
  }

  // Count the number of likes for each author
  const authorLikeCount = _.reduce(blogs, (result, blog) => {
    result[blog.author] = (result[blog.author] || 0) + blog.likes
    return result
  }, {})

  // Find the author with the most likes
  const mostLikedAuthor = _.maxBy(Object.keys(authorLikeCount), author => authorLikeCount[author])
  
  return {
    author: mostLikedAuthor,
    likes: authorLikeCount[mostLikedAuthor]
  }
}

module.exports = {
  dummy,
  totalLikes,
  favoriteBlog,
  mostBlogs,
  mostLikes
}