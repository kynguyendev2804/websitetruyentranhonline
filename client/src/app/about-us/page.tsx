import Title from "@/components/share/Title"
import { nameSite } from "@/constant/shareItem"
import type { Metadata } from 'next'



export async function generateMetadata(): Promise<Metadata> {
    return {
        title: `ABOUT US - ${nameSite}`,
        description: `welcome to ${nameSite}`,
    }
}
const page = () => {
    return (
        <div className="lg:flex lg:container lg:pt-[50px] pb-[70px]">
            <div className='mb-[70px]  w-full '>
                <div className=' '>
                    <Title title={"ABOUT US"} />
                    <div className=' bg-dark2  py-20 text-[16px] px-20 '>
                        <p className="mb-25">
                            Welcome to {nameSite}, your number one source for all things manga. It’s a place where you can find high-quality manga online absolutely always free. We’re dedicated to providing you the best of manga comic, and this website has been made specifically for all manga lovers who want to read al kinds of manhua and even manhwa. everything about manga.
                        </p>
                        <p className="mb-25">
                            Our commitment is to provide all high quality content to any people of all ages on around of the world. To share our passion and love for manga, through wonderful and meaningful stories for all her fans and our commitment to make it free for all.
                        </p>
                        <p className="mb-25">
                            HARIMANGA is a page for all Anime, Manga, Manhwa, Manhua, Gamer and Cosplay fans. Where you can share all your anime related memes, anime suggestions, reviews, manga suggestions, character fanfiction, favourite quotes, and just those everyday anime things that you love, especailly those memes.
                        </p>
                        <p className="mb-25">
                            This page is dedicated to all levels of anime fans from the basics to the Otaku elite, even those anime trolls have a place they can fill here (within in basic reasoning) Please just take a moment to go through our rules. Respect everyone. Note: We allow trolling soo have fun, just know the admin and mods have no chill. ONLY ecchi posts are allowed.. note Censored Hentai is not ecchi, pedophilia posts will be banned and your profile WILL BE reported.
                        </p>
                        <p className="mb-25">
                            Do not advertise your page/group. Refrain from re-posting pictures. Just don’t intentionally spam the page. Hate speech will not be tolerated when it comes to racism, religion or gender. You WILL instantly be blocked, NO EXCEPTIONS.. Note: If you don’t like the group, feel free to leave. The admins and Mods are also willing, I should say, very willing to teach you how to leave if in any case, you don’t know how to.
                        </p>
                        <p className="mb-25">
                            No selfies unless you are cosplaying We give one warning only. If you have any question about the group, ask the admins Most of all have fun and share your favourite anime links, pictures, descriptions, ships, cosplayers etc. with us.
                        </p>
                    </div>

                </div>
            </div>
        </div>
    )
}

export default page