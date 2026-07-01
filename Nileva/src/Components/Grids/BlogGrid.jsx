import BlogCard from "../../Components/Cards/BlogCard";
function BlogGrid(){
    const blogs = [
        {
            id: 1,
            image:"https://images.unsplash.com/photo-1606813907291-d86efa9b94db",
            num: 1,
            cat: "Best Phones Under 20K",
            blogger: "Jane K.",
            date: "25 Feb 2026",
            time: 5,
            description: "Discover the top budget smartphones with great features and performance for everyday use. "
        },
        {
             id: 2,
            image:"https://images.unsplash.com/photo-1542838132-92c53300491e",
            num: 2,
            cat: "How to Choose Groceries",
            blogger: "Mark L.",
            date: "22 Feb 2026",
            time: 4,
            description: "Learn how to pick fresh, healthy, and budget-friendly gloceries every time you shop."
        },
        {
             id: 3,
            image:"https://images.unsplash.com/photo-1606813907291-d86efa9b94db",
            num: 3,
            cat: "Top Fashion Trends",
            blogger: "Sarah M.",
            date: "20 Feb 2026",
            time: 6,
            description: "Stay ahead of the curve with the latest fashion trends and style tips for every occasion."
        },
        {
             id: 4,
            image:"https://images.unsplash.com/photo-1542838132-92c53300491e",
            num: 4,
            cat: "Smart Shopping Tips",
            blogger: "David O.",
            date: "18 Feb 2026",
            time: 4,
            description: "Learn the best ways to save money and get the most value from your online shopping experience."
        }
    ];
    return(
         <section class="blog">

    <div class="section-header">
        <h2>Latest Articles</h2>
        <p class="subtext">Stay updated with trends, tips, and guides from TradePulse</p>
        <button class="view-all-blog">View All Articles</button>
    </div>

    <div class="blog-grid">
        {blogs.map((blog) => (
            <BlogCard
                key={blog.id}
                image={blog.image}
                num={blog.num}
                cat={blog.cat}
                blogger={blog.blogger}
                date={blog.date}
                time={blog.time}
                description={blog.description}
            />
        ))}
    </div>

</section>
    );
}

export default BlogGrid