export const urlDetailComic = (slugComic: string) => {
    return (
        "/manga/" + slugComic
    )
}
export const urlChapter = (slugComic: string, chapter: any) => {
    return (
        "/manga/" + slugComic + "/" + `chapter-${chapter}`
    )
}
export const urlCategory = (slug: string) => {
    return (
        `/genres/${slug}`
    )
}