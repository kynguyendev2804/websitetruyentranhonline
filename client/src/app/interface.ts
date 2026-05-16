export interface basicDataInterface {
    id: string,
    name: string,
    slug: string,
    img: string,
}

export interface cardStarInterface extends basicDataInterface {
    avgLike: number,
    chapters: { id: string, name: string }[],
}
export interface searchDataInterface extends basicDataInterface {
    categories: { name: string, slug: string }[],
    chapters: { id: string, name: string }[],
}


export interface bannerInterface {
    story: {
        id: string,
        name: string,
        slug: string,
        img: string,
        chapters: { id: string, name: string }[],
        des: string,
        categories: { name: string, slug: string }[],
    }
}

export interface rankTypeInterFace {
    dataWeek: rankTableInterface[],
    dataMonth: rankTableInterface[],
    dataAll: rankTableInterface[],
}
export interface rankTableInterface {
    story: {
        id: string,
        name: string,
        slug: string,
        img: string,
        categories: { name: string, slug: string }[],
        avgLike: number,
    }
}
export interface sliderInterFace {
    story: {
        id: string,
        name: string,
        slug: string,
        img: string,
        avgLike: number,
        chapters: { id: string, name: string }[],
    }
}


export interface comicLastestUpdateInterface extends basicDataInterface {
    chapters: { name: string, createdAt: string }[],
}
export interface categoryInterFace {
    id: number,
    name: string,
    slug: string,
    hot: any,
}
export interface popularDayInterFace extends basicDataInterface {
    avtLike: number,
    chapters: { id: string, name: string }[],
}

export interface detailComicInterFace extends basicDataInterface {
    des: string,
    like: string,
    avgLike: string,
    follow: string,
    // rate: string,
    // totalrate: string,
    // bookmark: string,
    rankView: { view: string, }
    categories: { id: string, name: string, slug: string, }[],
    chapters: { id: string, name: string, view: string, createdAt: string }[],
}


export interface chapterInterFace {
    id: string,
    name: string,
    img: string,
    story: { id: string, name: string, slug: string, img: string, avgLike: string },
}

export interface genresInterFace {
    totalPage: number,
    data: { id: string, name: string, slug: string, StoryCategories: { story: any }[] },
}
