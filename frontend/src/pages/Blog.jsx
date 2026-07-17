import React from 'react';
import api from '../api/axios';
import './Blog.css';

function Blog() {
  return (
    <>
        <section id="latest-blog" ClassName="py-5">
        <div ClassName="container-fluid">
        <div ClassName="row">
            <div ClassName="section-header d-flex align-items-center justify-content-between my-5">
            <h2 ClassName="section-title">Our Recent Blog</h2>
            <div ClassName="btn-wrap align-right">
                <a href="#" ClassName="d-flex align-items-center nav-link">Read All Articles <svg width="24" height="24"><use xlink:href="#arrow-right"></use></svg></a>
            </div>
            </div>
        </div>
        <div ClassName="row">
            <div ClassName="col-md-4">
            <article ClassName="post-item card border-0 shadow-sm p-3">
                <div ClassName="image-holder zoom-effect">
                <a href="#">
                    <img src="images/post-thumb-1.jpg" alt="post" ClassName="card-img-top" />
                </a>
                </div>
                <div ClassName="card-body">
                <div ClassName="post-meta d-flex text-uppercase gap-3 my-2 align-items-center">
                    <div ClassName="meta-date"><svg width="16" height="16"><use xlink:href="#calendar"></use></svg>22 Aug 2021</div>
                    <div ClassName="meta-categories"><svg width="16" height="16"><use xlink:href="#category"></use></svg>tips & tricks</div>
                </div>
                <div ClassName="post-header">
                    <h3 ClassName="post-title">
                    <a href="#" ClassName="text-decoration-none">Top 10 fruits for morning digestion</a>
                    </h3>
                    <p>..</p>
                </div>
                </div>
            </article>
            </div>
            <div ClassName="col-md-4">
            <article ClassName="post-item card border-0 shadow-sm p-3">
                <div ClassName="image-holder zoom-effect">
                <a href="#">
                    <img src="images/post-thumb-2.jpg" alt="post" ClassName="card-img-top" />
                </a>
                </div>
                <div ClassName="card-body">
                <div ClassName="post-meta d-flex text-uppercase gap-3 my-2 align-items-center">
                    <div ClassName="meta-date"><svg width="16" height="16"><use xlink:href="#calendar"></use></svg>25 Aug 2021</div>
                    <div ClassName="meta-categories"><svg width="16" height="16"><use xlink:href="#category"></use></svg>trending</div>
                </div>
                <div ClassName="post-header">
                    <h3 ClassName="post-title">
                    <a href="#" ClassName="text-decoration-none">Latest agricultural trends in africa</a>
                    </h3>
                    <p>..</p>
                </div>
                </div>
            </article>
            </div>
            <div ClassName="col-md-4">
            <article ClassName="post-item card border-0 shadow-sm p-3">
                <div ClassName="image-holder zoom-effect">
                <a href="#">
                    <img src="images/post-thumb-3.jpg" alt="post" ClassName="card-img-top" />
                </a>
                </div>
                <div ClassName="card-body">
                <div ClassName="post-meta d-flex text-uppercase gap-3 my-2 align-items-center">
                    <div ClassName="meta-date"><svg width="16" height="16"><use xlink:href="#calendar"></use></svg>28 Aug 2021</div>
                    <div ClassName="meta-categories"><svg width="16" height="16"><use xlink:href="#category"></use></svg>inspiration</div>
                </div>
                <div ClassName="post-header">
                    <h3 ClassName="post-title">
                    <a href="#" ClassName="text-decoration-none">10 Different Ways to Incorporate Vegetables into Your Diet</a>
                    </h3>
                    <p>..</p>
                </div>
                </div>
            </article>
            </div>
        </div>
        </div>
        </section>

    
    </>
  )
}

export default Blog
