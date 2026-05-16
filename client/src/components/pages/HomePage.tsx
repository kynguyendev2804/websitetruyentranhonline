
import Slider from "../homePage/Slider";
import NewComic from "../homePage/NewComic";
import Banner from "../homePage/Banner";
import RankTable from "../homePage/RankTable";
import CategoryTable from "../homePage/CategoryTable";
import NewSeries from "../homePage/NewSeries";
import Script from "next/script";
import { categoryInterFace, comicLastestUpdateInterface, bannerInterface, rankTypeInterFace, sliderInterFace } from "@/app/interface";

interface props {
    rankTable: rankTypeInterFace,
    comicUpdate: comicLastestUpdateInterface[]
    category: categoryInterFace[],
    newSeries: comicLastestUpdateInterface[],
    popularDay: sliderInterFace[],
    slider: bannerInterface[],
    page?: {
        totalPage: number,
        numberPage: number
    }
}
// banner, rengesBar, slider, newComic, newSeries, recomment, rankTable, categoryTable
const HomePage = ({ rankTable, comicUpdate, category, newSeries, popularDay, slider, page }: props) => {
    return (
        <div className="">
            <Banner data={slider} />
            {/* <RengesBar data={category} /> */}
            <div className=" md:hidden mt-15 md:mt-0 flex justify-center">
                {/* <Script type="text/javascript">
                    {`atOptions = {
                        'key' : '6de5d12d4dfa09e7085d9b1f7a17cdf1',
                    'format' : 'iframe',
                    'height' : 250,
                    'width' : 300,
                    'params' : { }
	                };`}
                </Script>
                <Script type="text/javascript" src="//www.highperformanceformat.com/6de5d12d4dfa09e7085d9b1f7a17cdf1/invoke.js" /> */}
            </div>
            <div className="md:mt-35 mt-15 mb-[90px] lg:px-20   ">

                <Slider data={popularDay} />
                <div className="lg:flex lg:container lg:pt-25 ">
                    <div className="lg:w-[70%] ">
                        <NewComic data={comicUpdate} page={page} />
                        <NewSeries data={newSeries} />
                    </div>
                    <div className="lg:ml-15 lg:w-[30%]  ">
                        <RankTable data={rankTable} />
                        <CategoryTable data={category} />
                    </div>

                </div>
            </div>
        </div>
    )
}

export default HomePage