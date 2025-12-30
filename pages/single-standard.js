import Head from 'next/head'
import parse from 'html-react-parser'
import Header from '../components/Header'
import Footer from '../components/Footer'

export default function SingleStandard() {
  const bodyHtml = `

  <!-- content
   ================================================== -->
   <section id="content-wrap" class="blog-single">
    	<div class="row">
    		<div class="col-twelve">

    			<article class="format-standard">  

    				<div class="content-media">
					<div class="post-thumb">
						<img src="images/thumbs/single/single-01.jpg"> 
					</div>  
				</div>

				<div class="primary-content">

					<h1 class="page-title">Hey, This Is A Standard Format Post.</h1>

					<ul class="entry-meta">
						<li class="date">September 06, 2016</li>									
					</ul>					

					<p class="lead">Duis ex ad cupidatat tempor Excepteur cillum cupidatat fugiat nostrud cupidatat dolor sunt sint sit nisi est eu exercitation incididunt adipisicing veniam velit id fugiat enim mollit amet anim veniam dolor dolor irure velit commodo cillum sit nulla ullamco magna amet magna cupidatat qui labore cillum sit in tempor veniam consequat non laborum adipisicing aliqua ea nisi sint.</p> 

					<!-- post body omitted for brevity (copied from original) -->

				</div> <!-- end entry-primary -->

			</article>
   
			<!-- comments and footer copied from original -->

`;

  const mainContent = bodyHtml.replace(/^[\s\S]*<\/header>/, '').replace(/<footer[\s\S]*/,'').trim();

  return (
    <>
      <Head>
        <title>Standard Format Post - Abstract</title>
      </Head>
      <Header />
      <main id="main-content">{parse(mainContent)}</main>
      <Footer />
    </>
  )
}