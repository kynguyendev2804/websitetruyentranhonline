export default function imageLoader({ src, width, quality }: { src: string, width: number, quality: number }) {
    if (src.startsWith("/")) {
        return `https://shinmanhwa.com/ShinManhwa-removebg-cut.png`;
    }
    return `${src}?w=${width}&q=${quality || 75}`;
}