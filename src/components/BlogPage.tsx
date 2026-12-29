import SectionTitle from "@/components/SectionTitle";
import { blogPosts } from "@/data/portfolio-data";

const BlogCard = ({ img, title, category, date, desc, link }: { img: string; title: string; category: string; date: string; desc: string; link: string }) => {
    return (
        <a href={link} target="_blank" rel="noopener noreferrer" className="group bg-secondary border border-vcard-card-border rounded-xl overflow-hidden hover:border-vcard-gold/30 transition-colors text-left">
            <div className="aspect-video overflow-hidden">
                <img src={img} alt={title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" loading="lazy" decoding="async" />
            </div>
            <div className="p-4">
                <div className="flex items-center gap-2 mb-2">
                    <span className="text-vcard-gold text-[10px] font-medium">{category}</span>
                    <span className="text-vcard-text-muted text-[10px]">•</span>
                    <span className="text-vcard-text-muted text-[10px]">{date}</span>
                </div>
                <h3 className="text-foreground text-sm font-semibold mb-1 line-clamp-2">{title}</h3>
                <p className="text-vcard-text-muted text-xs leading-relaxed line-clamp-2">{desc}</p>
            </div>
        </a>
    );
};

const BlogPage = () => {
  return (
    <div className="animate-detail-in">
      <SectionTitle>My Blogs</SectionTitle>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {blogPosts.map((post) => (
          <BlogCard key={post.title} img={post.img} title={post.title} category={post.category} date={post.date} desc={post.desc} link={post.link} />
        ))}
      </div>
    </div>
  );
};

export default BlogPage;
