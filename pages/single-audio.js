import Head from 'next/head'
import { useEffect } from 'react'
import Header from '../components/Header'
import Footer from '../components/Footer'
import PostContent from '../components/PostContent'
import AuthorProfile from '../components/AuthorProfile'
import Pagenav from '../components/Pagenav'
import { AudioPlayer, Thumbnail } from '../components/Media'

export default function SingleAudio() {
  useEffect(() => {
    if (typeof window !== 'undefined' && typeof window.ABSTRACT_reinit === 'function') {
      setTimeout(() => window.ABSTRACT_reinit(), 50)
    }
  }, [])

  return (
    <>
      <Head>
        <title>Audio Post - Abstract</title>
      </Head>
      <Header />

      <section id="content-wrap" className="blog-single">
        <div className="row">
          <div className="col-twelve">
            <article className="format-audio">
              <div className="content-media">
                <Thumbnail src="/images/thumbs/single/single-02.jpg" />
                <AudioPlayer id="player2" src="/media/AirReview-Landmarks-02-ChasingCorporate.mp3" />
              </div>

              <PostContent>
                <h1 className="entry-title">Hey, This Is an Audio Format Post.</h1>

                <ul className="entry-meta">
                  <li className="date">October 09, 2015</li>
                </ul>







<div className="entry-content">
                  <p>
                    Lorem ipsum dolor sit amet, consectetur adipisicing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
                  </p>
                </div>

                <AuthorProfile
                  name="Author"
                  avatar="/images/avatars/user-01.jpg"
                  bio="This is a short author bio. Connect with me on social media."
                />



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