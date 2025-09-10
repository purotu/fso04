const { test, describe } = require('node:test')
const assert = require('node:assert')
const list_helper = require('../utils/list_helper')

describe('total likes', () => {

    test('of empty list is zero', () => {
        const blogs = []
        const result = list_helper.totalLikes(blogs)
        assert.strictEqual(result, 0)
    })

    test('when list has only one blog, equals the likes of that', () => {
        const blogs = [
            {
                title: 'Blog 1',
                author: 'Author 1',
                url: 'https://example.com/blog1',
                likes: 5
            }
        ]
        const result = list_helper.totalLikes(blogs)
        assert.strictEqual(result, 5)
    })

    describe('favorite blog', () => {

      test('of a list with one blog is that blog', () => {
        const blogs = [
          {
            title: 'Blog 1',
            author: 'Author 1',
            url: 'https://example.com/blog1',
            likes: 5
          }
        ]
        const result = list_helper.favoriteBlog(blogs)
        assert.strictEqual(result, blogs[0])
      })

      test('of a bigger list is found correctly', () => {
        const blogs = [
          {
            title: 'Blog 1',
            author: 'Author 1',
            url: 'https://example.com/blog1',
            likes: 5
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
          }
        ]
        const result = list_helper.favoriteBlog(blogs)
        assert.strictEqual(result, blogs[1])
      })

      test('of a list with many blogs is found correctly', () => {
        const blogs = [
          {
            title: 'Blog 1',
            author: 'Author 1',
            url: 'https://example.com/blog1',
            likes: 5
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
          }
        ]
        const result = list_helper.favoriteBlog(blogs)
        assert.strictEqual(result, blogs[1])
      })

    })

})

describe('most blogs', () => {

  test('of empty list is zero', () => {
    const blogs = []
    const result = list_helper.mostBlogs(blogs)
    assert.deepStrictEqual(result, { author: null, blogs: 0 })
  })

  test('when list has only one blog, equals the author of that', () => {
    const blogs = [
      {
        title: 'Blog 1',
        author: 'Author 1',
        url: 'https://example.com/blog1',
        likes: 5
      }
    ]
    const result = list_helper.mostBlogs(blogs)
    assert.strictEqual(result.author, 'Author 1')
    assert.strictEqual(result.blogs, 1)
  })

  test('of a bigger list is found correctly', () => {
    const blogs = [
      {
        title: 'Blog 1',
        author: 'Author 1',
        url: 'https://example.com/blog1',
        likes: 5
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
      }
    ]
    const result = list_helper.mostBlogs(blogs)
    assert.deepStrictEqual(result.author, 'Author 1')
    assert.deepStrictEqual(result.blogs, 1)
  })

})

describe('most likes', () => {

  test('of empty list is zero', () => {
    const blogs = []
    const result = list_helper.mostLikes(blogs)
    assert.deepStrictEqual(result, { author: null, likes: 0 })
  })

  test('when list has only one blog, equals the author of that', () => {
    const blogs = [
      {
        title: 'Blog 1',
        author: 'Author 1',
        url: 'https://example.com/blog1',
        likes: 5
      }
    ]
    const result = list_helper.mostLikes(blogs)
    assert.strictEqual(result.author, 'Author 1')
    assert.strictEqual(result.likes, 5)
  })

  test('of a bigger list is found correctly', () => {
    const blogs = [
      {
        title: 'Blog 1',
        author: 'Author 1',
        url: 'https://example.com/blog1',
        likes: 5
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
      }
    ]
    const result = list_helper.mostLikes(blogs)
    assert.strictEqual(result.author, 'Author 2')
    assert.strictEqual(result.likes, 10)
  })

})
