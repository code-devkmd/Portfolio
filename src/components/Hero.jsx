function Hero() {
    return (
        <section id="hero">
            <div className="hero-wrap z1">
                <div>
                    <div className="hero-badge">
                        <span className="badge-dot"></span>Available for freelance projects
                    </div>
                    <h1 className="hero-h1">
                        I Build<br />
                        <span className="line2">Websites That</span>
                        <span className="line3">Get Results.</span>
                    </h1>
                    <p className="hero-sub">
                        <strong>Code-Dev</strong> — a self-taught freelance developer
                        building clean, fast, professional websites for local businesses and
                        startups. React · Node.js · Python · Full-Stack.
                    </p>
                    <div className="hero-ctas">
                        <a href="#projects" className="btn-primary">View My Work →</a>
                        <a href="#contact" className="btn-secondary">Get a Free Quote</a>
                    </div>
                    <div className="hero-stats">
                        <div>
                            <div className="stat-n">5+</div>
                            <div className="stat-l">Projects Delivered</div>
                        </div>
                        <div>
                            <div className="stat-n">3+</div>
                            <div className="stat-l">Happy Clients</div>
                        </div>
                        <div>
                            <div className="stat-n">100%</div>
                            <div className="stat-l">On-Time Delivery</div>
                        </div>
                    </div>
                </div>

                <div className="hero-terminal">
                    <div className="tbar">
                        <div className="tdot" style={{ background: '#ff5f57' }}
                            
                        ></div>
                        <div className="tdot" style={{ background: '#febc2e' }}></div>
                        <div className="tdot" style={{background: '#28c840'}}></div>
                        <div className="ttitle">terminal — profile.sh</div>
                    </div>
                    <div className="tbody">
                        <div className="tl">
                            <span className="tp">$</span><span className="tc"> whoami</span>
                        </div>
                        <div className="to a">Code-Dev</div>
                        <br />
                        <div className="tl">
                            <span className="tp">$</span><span className="tc"> cat skills.json</span>
                        </div>
                        <div className="to b">"frontend": ["HTML","CSS","JS","React"]</div>
                        <div className="to b">"backend": ["Node.js","Express","Python"]</div>
                        <div className="to b">"deploy": ["Vercel","GitHub","Domains"]</div>
                        <br />
                        <div className="tl">
                            <span className="tp">$</span><span className="tc"> cat services.txt</span>
                        </div>
                        <div className="to">Web Design &amp; Development</div>
                        <div className="to">Landing Pages</div>
                        <div className="to">SEO Optimization</div>
                        <div className="to">Maintenance &amp; Hosting</div>
                        <br />
                        <div className="tl">
                            <span className="tp">$</span><span className="tc"> echo $STATUS</span>
                        </div>
                        <div className="to g">✓ Available for new projects</div>
                        <br />
                        <div className="tl">
                            <span className="tp">$</span><span className="tcursor"></span>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}

export default Hero;