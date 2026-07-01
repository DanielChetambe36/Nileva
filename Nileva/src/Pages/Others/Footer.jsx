
function Footer(){
    return(
    <footer className="footer">
        <div className="footer-top">
            <div className="footer-links">
                <h3>Quick Links</h3>
                <ul>
                    <li><a href="#">About Us</a></li>
                    <li><a href="#">Contact</a></li>
                    <li><a href="#">Help Center</a></li>
                    <li><a href="#">Policies</a></li>
                    <li><a href="#">Terms & Conditions</a></li>
                </ul>
            </div>

            <div className="footer-social">
                <h3>Follow Us</h3>
                <p>Facebook | Instagram | WhatsApp | X | TikTok</p>
            </div>

            <div className="footer-newsletter">
                <h3>Newsletter</h3>
                <p>Subscribe for offers & updates</p>
                <input type="email" placeholder="Email address" />
                <button>Subscribe</button>
            </div>
        </div>

        <div className="footer-bottom">
            <p>© 2025 Smart Retail. All Rights Reserved.</p>
        </div>
    </footer>
    );
}

export default Footer