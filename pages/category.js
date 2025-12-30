import Head from 'next/head'
import parse from 'html-react-parser'
import Header from '../components/Header'
import Footer from '../components/Footer'

export default function Category() {
  const bodyHtml = `

  <!-- page header
   ================================================== -->
   <section id="page-header">
    	<div class="row current-cat">
    		<div class="col-full">
    			<h1>Category: Photography</h1>
    		</div>    		
    	</div>
   </section>

   
   <!-- masonry
   ================================================== -->
   <section id="bricks" class="with-top-sep">

    	<div class="row masonry">

    		<!-- brick-wrapper -->
         <div class="bricks-wrapper">

          	<div class="grid-sizer"></div>

          	<article class="brick entry format-standard animate-this">

               <div class="entry-thumb">
                  <a href="single-standard.html" class="thumb-link">
		                  <img src="images/thumbs/diagonal-building.jpg" alt="building">             
                  </a>
               </div>

               <div class="entry-text">
               	<div class="entry-header">

               		<div class="entry-meta">
               			<span class="cat-links">
               				<a href="#">Design</a> 
               				<a href="#">Photography</a>               				
               			</span>			
               		</div>

               		<h1 class="entry-title"><a href="single-standard.html">Just a Standard Format Post.</a></h1>
               		
               	</div>
				<div class="entry-excerpt">
					Lorem ipsum Sed eiusmod esse aliqua sed incididunt aliqua incididunt mollit id et sit proident dolor nulla sed commodo est ad minim elit reprehenderit nisi officia aute incididunt velit sint in aliqua cillum in consequat consequat in culpa in anim.
				</div>
               </div>

        		</article> <!-- end article -->

          	<article class="brick entry format-standard animate-this">

               <div class="entry-thumb">
                  <a href="single-standard.html" class="thumb-link">
		                  <img src="images/thumbs/ferris-wheel.jpg" alt="ferris wheel">                   
                  </a>
               </div>

               <div class="entry-text">
               	<div class="entry-header">

               		<div class="entry-meta">
               			<span class="cat-links">
               				<a href="#">Design</a> 
               				<a href="#">UI</a>                			
               			</span>			
               		</div>

               		<h1 class="entry-title"><a href="single-standard.html">This Is Another Standard Format Post.</a></h1>
               		
               	</div>
				<div class="entry-excerpt">
					Lorem ipsum Sed eiusmod esse aliqua sed incididunt aliqua incididunt mollit id et sit proident dolor nulla sed commodo est ad minim elit reprehenderit nisi officia aute incididunt velit sint in aliqua cillum in consequat consequat in culpa in anim.
				</div>
               </div>
               
        		</article> <!-- end article -->

        	<!-- rest of content copied from original HTML (footer & scripts) -->

`;

  const mainContent = bodyHtml.replace(/^[\s\S]*<\/header>/, '').replace(/<footer[\s\S]*/,'').trim();

  return (
    <>
      <Head>
        <title>Category Page - Abstract</title>
      </Head>
      <Header />
      <main id="main-content">{parse(mainContent)}</main>
      <Footer />
    </>
  )
}