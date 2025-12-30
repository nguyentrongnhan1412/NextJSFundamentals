import Head from 'next/head'
import { useEffect } from 'react'
import Header from '../components/Header'
import Footer from '../components/Footer'
import PostContent from '../components/PostContent'
import AuthorProfile from '../components/AuthorProfile'
import Pagenav from '../components/Pagenav'

export default function SingleVideo() {
  useEffect(() => {
    if (typeof window !== 'undefined' && typeof window.ABSTRACT_reinit === 'function') {
      setTimeout(() => window.ABSTRACT_reinit(), 50)
    }
  }, [])

  return (
    <>
      <Head>
        <title>Video Post - Abstract</title>
      </Head>
      <Header />

      <section id="content-wrap" className="blog-single">
        <div className="row">
          <div className="col-twelve">
            <article className="format-video">
              <div className="content-media">
                <div className="fluid-video-wrapper">
                  <iframe src="https://player.vimeo.com/video/14592941?title=0&byline=0&portrait=0" width="640" height="360" frameBorder="0" webkitallowFullScreen mozallowFullScreen allowFullScreen></iframe>
                </div>
              </div>

              <PostContent>
                <h1 className="entry-title">Hey, This Is A Video Format Post.</h1>

                <ul className="entry-meta">
                  <li className="date">September 06, 2016</li>
                </ul>

                <p className="lead">Duis ex ad cupidatat tempor Excepteur cillum cupidatat fugiat nostrud cupidatat dolor sunt sint sit nisi est eu exercitation incididunt adipisicing veniam velit id fugiat enim mollit amet anim veniam dolor dolor irure velit commodo cillum sit nulla ullamco magna amet magna cupidatat qui labore cillum sit in tempor veniam consequat non laborum adipisicing aliqua ea nisi sint.</p>

                <p>Duis ex ad cupidatat tempor Excepteur cillum cupidatat fugiat nostrud cupidatat dolor sunt sint sit nisi est eu exercitation incididunt adipisicing veniam velit id fugiat enim mollit amet anim veniam dolor dolor irure velit commodo cillum sit nulla ullamco magna amet magna cupidatat qui labore cillum sit in tempor veniam consequat non laborum adipisicing aliqua ea nisi sint ut quis proident ullamco ut dolore culpa occaecat ut laboris in sit minim cupidatat ut dolor voluptate enim veniam consequat occaecat fugiat in adipisicing in amet Ut nulla nisi non ut enim aliqua laborum mollit quis nostrud sed sed.</p>

                <p><img src="/images/shutterbug.jpg" alt="" /></p>

                <h2>Large Heading</h2>

                <p>Harum quidem rerum facilis est et expedita distinctio. Nam libero tempore, cum soluta nobis est eligendi optio cumque nihil impedit quo minus <a href="#">omnis voluptas assumenda est</a> id quod maxime placeat facere possimus, omnis dolor repellendus. Temporibus autem quibusdam et aut officiis debitis aut rerum necessitatibus saepe eveniet ut et.</p>

                <blockquote><p>This is a simple example of a styled blockquote. A blockquote tag typically specifies a section that is quoted from another source of some sort, or highlighting text in your post.</p></blockquote>

                <p>Odio dignissimos ducimus qui blanditiis praesentium voluptatum deleniti atque corrupti dolores et quas molestias excepturi sint occaecati cupiditate non provident, similique sunt in culpa.</p>

                <h3>Smaller Heading</h3>

                <p>Quidem rerum facilis est et expedita distinctio. Nam libero tempore, cum soluta nobis est eligendi optio cumque nihil impedit quo minus id quod maxime placeat facere possimus, omnis voluptas assumenda est, omnis dolor repellendus.</p>

                <pre><code>{`code {
   font-size: 1.4rem;
   margin: 0 .2rem;
   padding: .2rem .6rem;
   white-space: nowrap;
   background: #F1F1F1;
   border: 1px solid #E1E1E1;
   border-radius: 3px;
}`}</code></pre>

                <ul>
                  <li>Donec nulla non metus auctor fringilla.
                    <ul>
                      <li>Lorem ipsum dolor sit amet.</li>
                      <li>Lorem ipsum dolor sit amet.</li>
                      <li>Lorem ipsum dolor sit amet.</li>
                    </ul>
                  </li>
                  <li>Donec nulla non metus auctor fringilla.</li>
                  <li>Donec nulla non metus auctor fringilla.</li>
                </ul>

                <p className="tags">
                  <span>Tagged in :</span>
                  <a href="#">orci</a><a href="#">lectus</a><a href="#">varius</a><a href="#">turpis</a>
                </p>

                <AuthorProfile>
                  Alias aperiam at debitis deserunt dignissimos dolorem doloribus, fuga fugiat impedit laudantium magni maxime nihil nisi quidem quisquam sed ullam voluptas voluptatum. Lorem ipsum dolor sit amet, consectetur adipisicing elit.
                </AuthorProfile>

              </PostContent>

              <Pagenav prev={{ href: '#', title: 'Tips on Minimalist Design' }} next={{ href: '#', title: 'Less Is More' }} />

            </article>
          </div>
        </div>
      </section>

      <Footer />
    </>
  )
}









