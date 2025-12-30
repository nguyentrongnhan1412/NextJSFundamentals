import Link from 'next/link'
import dynamic from 'next/dynamic'
// client-only user menu to avoid calling hooks during SSR
const UserMenu = dynamic(() => import('./UserMenu'), { ssr: false })

export default function Header(){

  return (
    <header className="short-header">
      <div className="gradient-block" />
      <div className="row header-content">
        <div className="logo">
          <Link href="/">Author</Link>
        </div>

        <nav id="main-nav-wrap">
          <ul className="main-navigation sf-menu">
            <li className="current"><Link href="/">Home</Link></li>
            <li className="has-children">
              <a href="/category">Categories</a>
              <ul className="sub-menu">
                <li><a href="/category">Wordpress</a></li>
                <li><a href="/category">HTML</a></li>
                <li><a href="/category">Photography</a></li>
                <li><a href="/category">UI</a></li>
                <li><a href="/category">Mockups</a></li>
                <li><a href="/category">Branding</a></li>
              </ul>
            </li>
            <li className="has-children">
              <a href="/single-standard">Blog</a>
              <ul className="sub-menu">
                <li><a href="/single-video">Video Post</a></li>
                <li><a href="/single-audio">Audio Post</a></li>
                <li><a href="/single-gallery">Gallery Post</a></li>
                <li><a href="/single-standard">Standard Post</a></li>
              </ul>
            </li>
            <li><a href="/style-guide">Styles</a></li>
            <li><a href="/about">About</a></li>
            <li><a href="/contact">Contact</a></li>
            <UserMenu />
          </ul>
        </nav>

        <div className="search-wrap">
          <form role="search" method="get" className="search-form" action="#">
            <label>
              <span className="hide-content">Search for:</span>
              <input type="search" className="search-field" placeholder="Type Your Keywords" name="s" autoComplete="off" />
            </label>
            <input type="submit" className="search-submit" value="Search" />
          </form>

          <a href="#" id="close-search" className="close-btn">Close</a>
        </div>

        <div className="triggers">
          <a className="search-trigger" href="#"><i className="fa fa-search" /></a>
          <a className="menu-toggle" href="#"><span>Menu</span></a>
        </div>
      </div>
    </header>
  )
}