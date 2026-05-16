import Title from "@/components/share/Title"
import { nameSite } from "@/constant/shareItem"
import type { Metadata } from 'next'

export async function generateMetadata(): Promise<Metadata> {
    return {
        title: `Privacy Policy - ${nameSite}`,
        description: `welcome to ${nameSite}`,
    }
}
const page = () => {
    return (
        <div className="lg:flex lg:container lg:pt-[50px] pb-[70px]">
            <div className='mb-[70px]  w-full '>
                <div className=' '>
                    <Title title={"Privacy Policy"} />
                    <div className=' bg-dark2 text-justify py-20 text-16 px-20 whitespace-pre-line '>
                        <p className=" whitespace-pre-line ">
                            Privacy
                            <br />
                            <br />
                            Comments
                            <br />
                            <br />
                            When visitors leave comments on the site, the site collects the data shown in the comments form, as well as the visitor’s IP address and browser user agent string to help spam detection.
                            <br />
                            <br />
                            Media
                            <br />
                            <br />
                            If you upload images to the website, you should avoid uploading images with embedded location data (EXIF GPS) included. Visitors to the website can download and extract any location data from images on the website.
                            <br />
                            <br />
                            Cookies
                            <br />
                            <br />
                            {nameSite} uses cookies, which are small pieces of data stored on the user’s device via the web browser. {nameSite} uses cookies to remember user preferences when browsing our site.
                            <br />
                            <br />
                            If you leave a comment on our site, you may opt-in to saving your name, email address, and website in cookies. This is for your convenience so that you do not have to fill in your details again when you leave another comment. These cookies will last for one year.
                            <br />
                            <br />
                            If you visit our login page, we will set a temporary cookie to determine if your browser accepts cookies. This cookie contains no personal data and is discarded when you close your browser.
                            <br />
                            <br />
                            Upon login, we will also set up several cookies to save your login information and screen display choices. Login cookies last for two days, and screen options cookies last for a year. If you select “Remember Me”, your login will persist for two weeks. If you log out of your account, the login cookies will be removed.
                            <br />
                            <br />
                            Embedded content from other websites
                            <br />
                            <br />
                            Articles on {nameSite} may include embedded content (e.g. videos, images, articles, etc.). Embedded content from other websites behaves in the exact same way as if the visitor has visited the other website.
                            <br />
                            <br />
                            These websites may collect data about you, use cookies, embed additional third-party tracking, and monitor your interaction with that embedded content, including tracking your interaction with the embedded content if you have an account or are logged in to that website.
                            <br />
                            <br />
                            Who we share your data with
                            <br />
                            <br />
                            The privacy of our members and visitors is one of the top priorities of {nameSite}. Therefore, our site does not share the personal information of anyone who logs into the site. However, accessing the site implies your consent to record your IP address and your service provider’s name for user security reasons.
                            <br />
                            <br />
                            How long we retain your data
                            <br />
                            <br />
                            The duration for which we retain your data depends on the type of data. For example, if you leave a comment, the comment and its metadata are retained indefinitely. This is so we can recognize and approve any follow-up comments automatically instead of holding them in a moderation queue.
                            <br />
                            <br />
                            For users that register on our website (if any), we also store the personal information they provide in their user profile. All users can see, edit, or delete their personal information at any time (except they cannot change their username). Website administrators can also see and edit that information.
                            <br />
                            <br />
                            What rights you have over your data
                            <br />
                            <br />
                            If you have an account on this website, you can request to receive an exported file of the personal data we hold about you, including any data you have provided to us. You can also ask us to erase any personal data we hold about you. This does not include any data that we are obligated to keep for administrative, legal or security purposes.
                            <br />
                            <br />
                            Changes made to site policies
                            <br />
                            <br />
                            {nameSite}  may change its policies at any time without notice to users. If you have any questions or concerns regarding our policies, you can send them to support@{nameSite} and a member of our team will contact you to resolve your issue.

                        </p>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default page