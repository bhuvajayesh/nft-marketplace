"use client";
import Image from "next/image";
import Header from "./component/Header";
import ButtonPurple from "./component/ButtonDark";
import ButtonBorder from "./component/ButtonBorder";
import Banner from "../../public/banner.jpg";
import User from "../../public/user-avatar.png";
import trendingPic1 from "../../public/trending-pic1.jpg";
import trendingThumb1 from "../../public/trending-animal-thumb1.jpg";
import trendingThumb2 from "../../public/trending-animal-thumb2.jpg";
import trendingAnimalUser from "../../public/trending-animal-user.jpg";
import trendingPic2 from "../../public/trending-pic2.jpg";
import trendingMagicThumb1 from "../../public/trending-magic-thumb1.jpg";
import trendingMagicThumb2 from "../../public/trending-magic-thumb2.jpg";
import trendingMagicUser from "../../public/trending-magic-user.jpg";
import trendingPic3 from "../../public/trending-pic3.jpg";
import trendingDiscoThumb1 from "../../public/trending-disco-thumb1.jpg";
import trendingDiscoThumb2 from "../../public/trending-disco-thumb2.jpg";
import trendingDiscoUser from "../../public/trending-disco-user.jpg";
import TopCreatorsPic1 from "../../public/creators-pic1.jpg";
import TopCreatorsPic2 from "../../public/creators-pic2.jpg";
import TopCreatorsPic3 from "../../public/creators-pic3.jpg";
import TopCreatorsPic4 from "../../public/creators-pic4.jpg";
import TopCreatorsPic5 from "../../public/creators-pic5.jpg";
import TopCreatorsPic6 from "../../public/creators-pic6.jpg";
import TopCreatorsPic7 from "../../public/creators-pic7.jpg";
import TopCreatorsPic8 from "../../public/creators-pic8.jpg";
import TopCreatorsPic9 from "../../public/creators-pic9.jpg";
import TopCreatorsPic10 from "../../public/creators-pic10.jpg";
import TopCreatorsPic11 from "../../public/creators-pic11.jpg";
import TopCreatorsPic12 from "../../public/creators-pic12.jpg";
import categorieBg1 from "../../public/categories-bg1.jpg";
import categorieBg2 from "../../public/categories-bg2.jpg";
import categorieBg3 from "../../public/categories-bg3.jpg";
import categorieBg4 from "../../public/categories-bg4.jpg";
import categorieBg5 from "../../public/categories-bg5.jpg";
import categorieBg6 from "../../public/categories-bg6.jpg";
import categorieBg7 from "../../public/categories-bg7.jpg";
import categorieBg8 from "../../public/categories-bg8.jpg";
import categorieIcon1 from "../../public/art-icon.svg";
import categorieIcon2 from "../../public/collectibles-icon.svg";
import categorieIcon3 from "../../public/music-icon.svg";
import categorieIcon4 from "../../public/photography-icon.svg";
import categorieIcon5 from "../../public/video-icon.svg";
import categorieIcon6 from "../../public/utility-icon.svg";
import categorieIcon7 from "../../public/sport-icon.svg";
import categorieIcon8 from "../../public/virtual-icon.svg";
import DiscoverNFTsPic1 from "../../public/discover-pic1.jpg";
import DiscoverNFTsPic2 from "../../public/discover-pic2.jpg";
import DiscoverNFTsPic3 from "../../public/discover-pic3.jpg";
import DiscoverNFTsUser1 from "../../public/moon-dancer-pic.jpg";
import DiscoverNFTsUser2 from "../../public/nebula-kid-pic.png";
import DiscoverNFTsUser3 from "../../public/spaceone-pic.png";
import AuctionTimer from "./component/AuctionTimer";
import HowItWorksPic1 from "../../public/how-it-work-icon1.svg";
import HowItWorksPic2 from "../../public/how-it-work-icon2.svg";
import HowItWorksPic3 from "../../public/how-it-work-icon3.svg";
import JoinWeeklyDigest from "../../public/join-weekly-digest.jpg";
import Footer from "./component/Footer";

const DiscoverList = [
  {
    discoverNum: "240k+",
    discoverDis: "Total Sale",
  },
  {
    discoverNum: "100k+",
    discoverDis: "Auctions",
  },
  {
    discoverNum: "240k+",
    discoverDis: "Artists",
  },
];

const TrendingCollection = [
  {
    trendingPic: trendingPic1,
    trendingThumb1: trendingThumb1,
    trendingThumb2: trendingThumb2,
    trendingThumbNum: "1025+",
    trendingTitle: "DSGN Animals",
    trendingUser: trendingAnimalUser,
    trendingUserName: "MrFox",
  },
  {
    trendingPic: trendingPic2,
    trendingThumb1: trendingMagicThumb1,
    trendingThumb2: trendingMagicThumb2,
    trendingThumbNum: "1025+",
    trendingTitle: "Magic Mushrooms",
    trendingUser: trendingMagicUser,
    trendingUserName: "Shroomie",
  },
  {
    trendingPic: trendingPic3,
    trendingThumb1: trendingDiscoThumb1,
    trendingThumb2: trendingDiscoThumb2,
    trendingThumbNum: "1025+",
    trendingTitle: "Disco Machines",
    trendingUser: trendingDiscoUser,
    trendingUserName: "BeKind2Robots",
  },
];

const TopCreators = [
  {
    id: 1,
    creatorsPic: TopCreatorsPic1,
    creatorsTitle: "Keepitreal",
    creatorsSales: "34.53 ETH",
  },
  {
    id: 2,
    creatorsPic: TopCreatorsPic2,
    creatorsTitle: "DigiLab",
    creatorsSales: "34.53 ETH",
  },
  {
    id: 3,
    creatorsPic: TopCreatorsPic3,
    creatorsTitle: "GravityOne",
    creatorsSales: "34.53 ETH",
  },
  {
    id: 4,
    creatorsPic: TopCreatorsPic4,
    creatorsTitle: "Juanie",
    creatorsSales: "34.53 ETH",
  },
  {
    id: 5,
    creatorsPic: TopCreatorsPic5,
    creatorsTitle: "BlueWhale",
    creatorsSales: "34.53 ETH",
  },
  {
    id: 6,
    creatorsPic: TopCreatorsPic6,
    creatorsTitle: "Mr Fox",
    creatorsSales: "34.53 ETH",
  },
  {
    id: 7,
    creatorsPic: TopCreatorsPic7,
    creatorsTitle: "Shroomie",
    creatorsSales: "34.53 ETH",
  },
  {
    id: 8,
    creatorsPic: TopCreatorsPic8,
    creatorsTitle: "Robotica",
    creatorsSales: "34.53 ETH",
  },
  {
    id: 9,
    creatorsPic: TopCreatorsPic9,
    creatorsTitle: "RustyRobot",
    creatorsSales: "34.53 ETH",
  },
  {
    id: 10,
    creatorsPic: TopCreatorsPic10,
    creatorsTitle: "Animakid",
    creatorsSales: "34.53 ETH",
  },
  {
    id: 11,
    creatorsPic: TopCreatorsPic11,
    creatorsTitle: "Dotgu",
    creatorsSales: "34.53 ETH",
  },
  {
    id: 12,
    creatorsPic: TopCreatorsPic12,
    creatorsTitle: "Ghiblier",
    creatorsSales: "34.53 ETH",
  },
];

const BrowseCategories = [
  {
    categorieBg: categorieBg1,
    categorieIcon: categorieIcon1,
    categorieName: "Art",
  },
  {
    categorieBg: categorieBg2,
    categorieIcon: categorieIcon2,
    categorieName: "Collectibles",
  },
  {
    categorieBg: categorieBg3,
    categorieIcon: categorieIcon3,
    categorieName: "Music",
  },
  {
    categorieBg: categorieBg4,
    categorieIcon: categorieIcon4,
    categorieName: "Photography",
  },
  {
    categorieBg: categorieBg5,
    categorieIcon: categorieIcon5,
    categorieName: "Video",
  },
  {
    categorieBg: categorieBg6,
    categorieIcon: categorieIcon6,
    categorieName: "Utility",
  },
  {
    categorieBg: categorieBg7,
    categorieIcon: categorieIcon7,
    categorieName: "Sport",
  },
  {
    categorieBg: categorieBg8,
    categorieIcon: categorieIcon8,
    categorieName: "Virtual Worlds",
  },
];

const DiscoverNFTs = [
  {
    DiscoverNFTsPic: DiscoverNFTsPic1,
    DiscoverNFTsTitle: "Distant Galaxy",
    DiscoverNFTsUser: DiscoverNFTsUser1,
    DiscoverNFTsUserName: "MoonDancer",
    DiscoverNFTsPrice: "1.63 ETH",
    DiscoverNFTsBid: "0.33 wETH",
  },
  {
    DiscoverNFTsPic: DiscoverNFTsPic2,
    DiscoverNFTsTitle: "Life On Edena",
    DiscoverNFTsUser: DiscoverNFTsUser2,
    DiscoverNFTsUserName: "NebulaKid",
    DiscoverNFTsPrice: "1.63 ETH",
    DiscoverNFTsBid: "0.33 wETH",
  },
  {
    DiscoverNFTsPic: DiscoverNFTsPic3,
    DiscoverNFTsTitle: "AstroFiction",
    DiscoverNFTsUser: DiscoverNFTsUser3,
    DiscoverNFTsUserName: "Spaceone",
    DiscoverNFTsPrice: "1.63 ETH",
    DiscoverNFTsBid: "0.33 wETH",
  },
];

const HowItWorks = [
  {
    HowItWorksPic: HowItWorksPic1,
    HowItWorksTitle: "Setup Your wallet",
    HowItWorksDisc:
      "Set up your wallet of choice. Connect it to the Animarket by clicking the wallet icon in the top right corner.",
  },
  {
    HowItWorksPic: HowItWorksPic2,
    HowItWorksTitle: "Create Collection",
    HowItWorksDisc:
      "Upload your work and setup your collection. Add a description, social links and floor price.",
  },
  {
    HowItWorksPic: HowItWorksPic3,
    HowItWorksTitle: "Start Earning",
    HowItWorksDisc:
      "Choose between auctions and fixed-price listings. Start earning by selling your NFTs or trading others.",
  },
];

export default function Home() {
  return (
    <>
      <Header />
      <div className="pt-[76px] md:pt-[88px] lg:pt-[100px]">
        <div className="max-w-[1082px] mx-auto px-[30px] md:px-4">
          <div className="py-10 md:py-12 xl:py-20 flex flex-col md:flex-row gap-10 md:gap-[30px]">
            <div className="md:w-1/2">
              <h1 className="text-[28px] md:text-4xl lg:text-6xl xl:text-[67px] font-semibold md:leading-[normal] capitalize">
                Discover digital art & Collect NFTs
              </h1>
              <p className="mt-5 md:md:text-lg lg:text-xl xl:text-[22px]">
                NFT marketplace UI created with Anima for Figma. Collect, buy
                and sell art from more than 20k NFT artists.
              </p>
              <ButtonPurple className="w-full md:w-auto h-[60px] md:h-auto justify-center px-10 lg:px-[50px] my-[30px]">
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 20 20"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    fillRule="evenodd"
                    clipRule="evenodd"
                    d="M6.17053 12.4494C6.28055 12.7766 6.10451 13.131 5.77734 13.241C4.71792 13.5973 4.15489 14.4866 3.85373 15.391C3.73414 15.7501 3.66189 16.0958 3.61848 16.3817C3.90434 16.3383 4.25006 16.266 4.60917 16.1464C5.51355 15.8453 6.4029 15.2823 6.75916 14.2228C6.86918 13.8957 7.2236 13.7196 7.55078 13.8296C7.87795 13.9397 8.05399 14.2941 7.94396 14.6213C7.4096 16.2103 6.08801 16.9715 5.00411 17.3324C4.45655 17.5148 3.94395 17.6048 3.5698 17.6497C3.38182 17.6722 3.22641 17.6836 3.116 17.6894C3.06074 17.6924 3.01658 17.6939 2.98505 17.6946C2.96928 17.695 2.95666 17.6952 2.94737 17.6954L2.93596 17.6955L2.93217 17.6955L2.93077 17.6955L2.93019 17.6955C2.92993 17.6955 2.92969 17.6955 2.92969 17.0705C2.30469 17.0705 2.30469 17.0702 2.30469 17.07L2.30469 17.0694L2.30469 17.068L2.30471 17.0642L2.30481 17.0528C2.30493 17.0435 2.30514 17.0309 2.30553 17.0151C2.30631 16.9836 2.30782 16.9394 2.31072 16.8842C2.31653 16.7738 2.32797 16.6184 2.35052 16.4304C2.3954 16.0562 2.48542 15.5436 2.66776 14.9961C3.0287 13.9122 3.78989 12.5906 5.37891 12.0562C5.70608 11.9462 6.0605 12.1222 6.17053 12.4494ZM2.92969 17.0705H2.30469C2.30469 17.4157 2.58451 17.6955 2.92969 17.6955V17.0705Z"
                    fill="white"
                  />
                  <path
                    fillRule="evenodd"
                    clipRule="evenodd"
                    d="M16.5462 3.45406C15.8208 3.34943 14.0351 3.31002 12.2076 5.13753L7.34482 10.0003L10 12.6555L14.8627 7.79271C16.6903 5.9652 16.6508 4.17951 16.5462 3.45406ZM16.7275 2.21727C15.7298 2.07282 13.5058 2.07157 11.3237 4.25365L6.019 9.55834C5.90179 9.67555 5.83594 9.83452 5.83594 10.0003C5.83594 10.166 5.90179 10.325 6.019 10.4422L9.55806 13.9813C9.80214 14.2254 10.1979 14.2254 10.4419 13.9813L15.7466 8.67659C17.9287 6.49452 17.9275 4.27052 17.783 3.27282C17.7465 3.0058 17.6235 2.75803 17.4329 2.5674C17.2422 2.37678 16.9945 2.25382 16.7275 2.21727Z"
                    fill="white"
                  />
                  <path
                    fillRule="evenodd"
                    clipRule="evenodd"
                    d="M14.422 8.49219C14.7672 8.49219 15.047 8.77201 15.047 9.11719V14.1641L15.0469 14.173C15.0423 14.5013 14.9086 14.8145 14.675 15.045L12.1527 17.575C11.9926 17.7349 11.7921 17.8484 11.5725 17.9033C11.353 17.9582 11.1227 17.9524 10.9061 17.8867C10.6896 17.8209 10.495 17.6976 10.343 17.5299C10.1912 17.3623 10.0877 17.1567 10.0435 16.9349C10.0434 16.9347 10.0435 16.9351 10.0435 16.9349L9.38731 13.6619C9.31946 13.3235 9.53882 12.9941 9.87727 12.9263C10.2157 12.8584 10.5451 13.0778 10.6129 13.4162L11.2694 16.6906L13.797 14.1552V9.11719C13.797 8.77201 14.0768 8.49219 14.422 8.49219Z"
                    fill="white"
                  />
                  <path
                    fillRule="evenodd"
                    clipRule="evenodd"
                    d="M5.82722 4.95319L5.83612 4.95312H10.883C11.2282 4.95312 11.508 5.23295 11.508 5.57812C11.508 5.9233 11.2282 6.20312 10.883 6.20312H5.84496L5.83991 6.20828L5.83988 6.20825L3.30957 8.73075L3.31054 8.73094L6.58398 9.38719C6.92242 9.45504 7.14178 9.78441 7.07393 10.1229C7.00608 10.4613 6.67671 10.6807 6.33827 10.6128L3.0658 9.95675C3.06562 9.95671 3.06543 9.95668 3.06524 9.95664C2.84349 9.91244 2.63788 9.80892 2.47031 9.65711C2.3026 9.50516 2.17928 9.31054 2.11351 9.094C2.04775 8.87746 2.042 8.64712 2.09689 8.42757C2.15178 8.20802 2.26525 8.00749 2.42518 7.84738L2.42612 7.84644L2.42612 7.84644L4.95522 5.32514C5.18573 5.09151 5.49894 4.95786 5.82722 4.95319Z"
                    fill="white"
                  />
                </svg>
                Get Started
              </ButtonPurple>
              <ul className="flex gap-[30px]">
                {DiscoverList.map((data, i) => {
                  return (
                    <li key={i} className="lg:min-w-[150px]">
                      <label className="font-['Space_Mono',monospace] text-[22px] md:text-2xl lg:text-[28px] font-bold">
                        {data.discoverNum}
                      </label>
                      <span className="block md:text-xl lg:text-2xl">
                        {data.discoverDis}
                      </span>
                    </li>
                  );
                })}
              </ul>
            </div>
            <div className="md:w-1/2 overflow-hidden">
              <Image src={Banner} alt="Banner" className="rounded-t-[20px]" />
              <div className="bg-[#3B3B3B] rounded-b-[20px] p-4 lg:px-5 lg:py-[22px]">
                <h5 className="mb-2.5 md:text-lg lg:text-xl xl:text-[22px] lg:leading-[31px] font-semibold">
                  Space Walking
                </h5>
                <div className="flex gap-3">
                  <Image
                    src={User}
                    alt="User"
                    className="w-6 aspect-square rounded-full"
                  />
                  <p>Animakid</p>
                </div>
              </div>
            </div>
          </div>
          <div className="py-10 md:py-12 xl:py-20">
            <div className="">
              <h3 className="text-[28px] md:text-3xl lg:text-[38px] font-semibold leading-[normal]">
                Trending Collection
              </h3>
              <p className="md:text-lg lg:text-xl xl:text-[22px] mt-2.5 capitalize">
                Checkout our weekly updated trending collection.
              </p>
            </div>
            <div className="mt-10 md:mt-[60px] grid md:grid-cols-3 gap-5 lg:gap-[30px]">
              {TrendingCollection.map((data, i) => {
                return (
                  <div key={i} className="flex-1">
                    <div className="overflow-hidden rounded-[20px] group">
                      <Image
                        src={data.trendingPic}
                        alt=""
                        className="w-full object-cover transform transition-transform duration-500 group-hover:scale-105"
                      />
                    </div>
                    <ul className="flex gap-2.5 lg:gap-[15px] my-[15px]">
                      <li className="flex-1">
                        <Image
                          src={data.trendingThumb1}
                          alt=""
                          className="rounded-[20px]"
                        />
                      </li>
                      <li className="flex-1">
                        <Image
                          src={data.trendingThumb2}
                          alt=""
                          className="rounded-[20px]"
                        />
                      </li>
                      <li className="flex-1 bg-[#A259FF] rounded-[20px] flex items-center justify-center font-['Space_Mono',monospace] md:text-lg lg:text-xl xl:text-[22px] font-bold">
                        {data.trendingThumbNum}
                      </li>
                    </ul>
                    <div className="">
                      <h5 className="md:text-lg lg:text-xl xl:text-[22px] font-semibold">
                        {data.trendingTitle}
                      </h5>
                      <div className="flex items-center gap-3 mt-2.5">
                        <Image
                          src={data.trendingUser}
                          alt=""
                          className="w-6 aspect-square rounded-full"
                        />
                        <p>{data.trendingUserName}</p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
          <div className="py-10 md:py-12 xl:py-20">
            <div className="flex flex-col md:flex-row gap-5 md:gap-0 md:items-end">
              <div className="flex-1">
                <h3 className="text-[28px] md:text-3xl lg:text-[38px] font-semibold leading-[normal]">
                  Top creators
                </h3>
                <p className="md:text-lg lg:text-xl xl:text-[22px] mt-2.5 capitalize">
                  Checkout Top Rated Creators on the NFT Marketplace
                </p>
              </div>
              <div className="flex-none">
                <ButtonBorder className="w-full md:w-auto justify-center px-10 lg:px-[50px]">
                  <svg
                    width="20"
                    height="20"
                    viewBox="0 0 20 20"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      fillRule="evenodd"
                      clipRule="evenodd"
                      d="M6.17053 12.4494C6.28055 12.7766 6.10451 13.131 5.77734 13.241C4.71792 13.5973 4.15489 14.4866 3.85373 15.391C3.73414 15.7501 3.66189 16.0958 3.61848 16.3817C3.90434 16.3383 4.25006 16.266 4.60917 16.1464C5.51355 15.8453 6.4029 15.2823 6.75916 14.2228C6.86918 13.8957 7.2236 13.7196 7.55078 13.8296C7.87795 13.9397 8.05399 14.2941 7.94396 14.6213C7.4096 16.2103 6.08801 16.9715 5.00411 17.3324C4.45655 17.5148 3.94395 17.6048 3.5698 17.6497C3.38182 17.6722 3.22641 17.6836 3.116 17.6894C3.06074 17.6924 3.01658 17.6939 2.98505 17.6946C2.96928 17.695 2.95666 17.6952 2.94737 17.6954L2.93596 17.6955L2.93217 17.6955L2.93077 17.6955L2.93019 17.6955C2.92993 17.6955 2.92969 17.6955 2.92969 17.0705C2.30469 17.0705 2.30469 17.0702 2.30469 17.07L2.30469 17.0694L2.30469 17.068L2.30471 17.0642L2.30481 17.0528C2.30493 17.0435 2.30514 17.0309 2.30553 17.0151C2.30631 16.9836 2.30782 16.9394 2.31072 16.8842C2.31653 16.7738 2.32797 16.6184 2.35052 16.4304C2.3954 16.0562 2.48542 15.5436 2.66776 14.9961C3.0287 13.9122 3.78989 12.5906 5.37891 12.0562C5.70608 11.9462 6.0605 12.1222 6.17053 12.4494ZM2.92969 17.0705H2.30469C2.30469 17.4157 2.58451 17.6955 2.92969 17.6955V17.0705Z"
                      fill="#A259FF"
                    />
                    <path
                      fillRule="evenodd"
                      clipRule="evenodd"
                      d="M16.5462 3.45406C15.8208 3.34943 14.0351 3.31002 12.2076 5.13753L7.34482 10.0003L10 12.6555L14.8627 7.79271C16.6903 5.9652 16.6508 4.17951 16.5462 3.45406ZM16.7275 2.21727C15.7298 2.07282 13.5058 2.07157 11.3237 4.25365L6.019 9.55834C5.90179 9.67555 5.83594 9.83452 5.83594 10.0003C5.83594 10.166 5.90179 10.325 6.019 10.4422L9.55806 13.9813C9.80214 14.2254 10.1979 14.2254 10.4419 13.9813L15.7466 8.67659C17.9287 6.49452 17.9275 4.27052 17.783 3.27282C17.7465 3.0058 17.6235 2.75803 17.4329 2.5674C17.2422 2.37678 16.9945 2.25382 16.7275 2.21727Z"
                      fill="#A259FF"
                    />
                    <path
                      fillRule="evenodd"
                      clipRule="evenodd"
                      d="M14.422 8.49219C14.7672 8.49219 15.047 8.77201 15.047 9.11719V14.1641L15.0469 14.173C15.0423 14.5013 14.9086 14.8145 14.675 15.045L12.1527 17.575C11.9926 17.7349 11.7921 17.8484 11.5725 17.9033C11.353 17.9582 11.1227 17.9524 10.9061 17.8867C10.6896 17.8209 10.495 17.6976 10.343 17.5299C10.1912 17.3623 10.0877 17.1567 10.0435 16.9349C10.0434 16.9347 10.0435 16.9351 10.0435 16.9349L9.38731 13.6619C9.31946 13.3235 9.53882 12.9941 9.87727 12.9263C10.2157 12.8584 10.5451 13.0778 10.6129 13.4162L11.2694 16.6906L13.797 14.1552V9.11719C13.797 8.77201 14.0768 8.49219 14.422 8.49219Z"
                      fill="#A259FF"
                    />
                    <path
                      fillRule="evenodd"
                      clipRule="evenodd"
                      d="M5.82625 4.95319L5.83515 4.95312H10.882C11.2272 4.95312 11.507 5.23295 11.507 5.57812C11.507 5.9233 11.2272 6.20312 10.882 6.20312H5.84399L5.83894 6.20828L5.83891 6.20825L3.30859 8.73075L3.30956 8.73094L6.583 9.38719C6.92144 9.45504 7.1408 9.78441 7.07295 10.1229C7.0051 10.4613 6.67574 10.6807 6.33729 10.6128L3.06483 9.95675C3.06464 9.95671 3.06445 9.95668 3.06426 9.95664C2.84252 9.91244 2.6369 9.80892 2.46933 9.65711C2.30162 9.50516 2.1783 9.31054 2.11254 9.094C2.04677 8.87746 2.04103 8.64712 2.09592 8.42757C2.15081 8.20802 2.26427 8.00749 2.4242 7.84738L2.42514 7.84644L2.42514 7.84644L4.95424 5.32514C5.18475 5.09151 5.49796 4.95786 5.82625 4.95319Z"
                      fill="#A259FF"
                    />
                  </svg>
                  View Rankings
                </ButtonBorder>
              </div>
            </div>
            <div className="grid md:grid-cols-3 lg:grid-cols-4 mt-10 md:mt-[60px] gap-5 lg:gap-[30px]">
              {TopCreators.map((data, i) => {
                return (
                  <div
                    key={i}
                    className="bg-[#3B3B3B] rounded-[20px] p-5 relative md:text-center flex items-center md:block gap-5"
                  >
                    <div className="bg-[#2B2B2B] rounded-full w-[30px] aspect-square flex items-center justify-center text-[#858584] font-['Space_Mono',monospace] absolute left-3 md:left-5 top-3 md:top-[18px]">
                      {data.id}
                    </div>
                    <Image
                      src={data.creatorsPic}
                      alt="Top Creator"
                      className="md:mx-auto rounded-full w-[60px] md:w-[100px] lg:w-[120px] aspect-square"
                    />
                    <div className="">
                      <h5 className="md:mt-5 mb-[5px] text-[22px] md:text-lg lg:text-xl xl:text-[22px] font-semibold leading-[normal]">
                        {data.creatorsTitle}
                      </h5>
                      <p className="flex justify-center gap-2.5">
                        <span className="text-[#858584]">Total Sales:</span>
                        <span className="font-['Space_Mono',monospace]">
                          {data.creatorsSales}
                        </span>
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
          <div className="py-10 md:py-12 xl:py-20">
            <div>
              <h3 className="text-[28px] md:text-3xl lg:text-[38px] font-semibold leading-[normal]">
                Browse Categories
              </h3>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 mt-10 md:mt-[60px] gap-5 lg:gap-[30px]">
              {BrowseCategories.map((data, i) => {
                return (
                  <div key={i}>
                    <div className="relative">
                      <Image
                        src={data.categorieBg}
                        alt="Categorie"
                        className="w-full rounded-t-[20px]"
                      />
                      <Image
                        src={data.categorieIcon}
                        alt="Categorie"
                        className="w-[100px] aspect-square absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
                      />
                    </div>
                    <div className="bg-[#3B3B3B] rounded-b-[20px] p-4 lg:pt-5 lg:pb-[25px] lg:px-[30px] text-[15px] md:text-lg lg:text-xl xl:text-[22px] font-semibold leading-[normal]">
                      {data.categorieName}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
          <div className="py-10 md:py-12 xl:py-20">
            <div className="flex flex-col md:flex-row gap-5 md:gap-0 md:items-end">
              <div className="flex-1">
                <h3 className="text-[28px] md:text-3xl lg:text-[38px] font-semibold leading-[normal]">
                  Discover More NFTs
                </h3>
                <p className="md:text-lg lg:text-xl xl:text-[22px] mt-2.5 capitalize">
                  Explore new trending NFTs
                </p>
              </div>
              <div className="flex-none">
                <ButtonBorder className="w-full md:w-auto justify-center px-10 lg:px-[50px]">
                  <svg
                    width="20"
                    height="20"
                    viewBox="0 0 20 20"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      fillRule="evenodd"
                      clipRule="evenodd"
                      d="M2.83931 6.74556C4.3292 5.25567 6.66714 3.75 10 3.75C13.3329 3.75 15.6708 5.25567 17.1607 6.74556C17.9038 7.4887 18.4397 8.23076 18.7906 8.78809C18.9664 9.06724 19.0966 9.30146 19.184 9.4683C19.2277 9.55176 19.2608 9.61849 19.2835 9.66569C19.2949 9.6893 19.3037 9.70804 19.3099 9.72157L19.3174 9.7379L19.3197 9.74306L19.3206 9.74487L19.3209 9.74558C19.321 9.74588 19.3211 9.74616 18.75 10C19.3211 10.2538 19.321 10.2541 19.3209 10.2544L19.3206 10.2551L19.3197 10.2569L19.3174 10.2621L19.3099 10.2784C19.3037 10.292 19.2949 10.3107 19.2835 10.3343C19.2608 10.3815 19.2277 10.4482 19.184 10.5317C19.0966 10.6985 18.9664 10.9328 18.7906 11.2119C18.4397 11.7692 17.9038 12.5113 17.1607 13.2544C15.6708 14.7443 13.3329 16.25 10 16.25C6.66714 16.25 4.3292 14.7443 2.83931 13.2544C2.09617 12.5113 1.5603 11.7692 1.20939 11.2119C1.03362 10.9328 0.903373 10.6985 0.815984 10.5317C0.772267 10.4482 0.739205 10.3815 0.716476 10.3343C0.705109 10.3107 0.696319 10.292 0.690066 10.2784L0.682582 10.2621L0.680256 10.2569L0.679445 10.2551L0.679127 10.2544C0.678993 10.2541 0.678868 10.2538 1.25 10C0.678868 9.74616 0.678993 9.74588 0.679127 9.74558L0.679445 9.74487L0.680256 9.74306L0.682582 9.7379L0.690066 9.72157C0.696319 9.70804 0.705109 9.6893 0.716476 9.66569C0.739205 9.61849 0.772267 9.55176 0.815984 9.4683C0.903373 9.30146 1.03362 9.06724 1.20939 8.78809C1.5603 8.23076 2.09617 7.4887 2.83931 6.74556ZM1.25 10L0.678868 9.74616C0.607044 9.90777 0.607044 10.0922 0.678868 10.2538L1.25 10ZM1.94882 10C2.02235 10.1377 2.12794 10.3248 2.26718 10.5459C2.58033 11.0433 3.06008 11.7074 3.72319 12.3706C5.0458 13.6932 7.08286 15 10 15C12.9171 15 14.9542 13.6932 16.2768 12.3706C16.9399 11.7074 17.4197 11.0433 17.7328 10.5459C17.8721 10.3248 17.9777 10.1377 18.0512 10C17.9777 9.86227 17.8721 9.67524 17.7328 9.4541C17.4197 8.95674 16.9399 8.29255 16.2768 7.62944C14.9542 6.30683 12.9171 5 10 5C7.08286 5 5.0458 6.30683 3.72319 7.62944C3.06008 8.29255 2.58033 8.95674 2.26718 9.4541C2.12794 9.67524 2.02235 9.86227 1.94882 10ZM18.75 10L19.3211 10.2538C19.393 10.0922 19.393 9.90777 19.3211 9.74616L18.75 10Z"
                      fill="#A259FF"
                    />
                    <path
                      fillRule="evenodd"
                      clipRule="evenodd"
                      d="M10 7.5C8.61929 7.5 7.5 8.61929 7.5 10C7.5 11.3807 8.61929 12.5 10 12.5C11.3807 12.5 12.5 11.3807 12.5 10C12.5 8.61929 11.3807 7.5 10 7.5ZM6.25 10C6.25 7.92893 7.92893 6.25 10 6.25C12.0711 6.25 13.75 7.92893 13.75 10C13.75 12.0711 12.0711 13.75 10 13.75C7.92893 13.75 6.25 12.0711 6.25 10Z"
                      fill="#A259FF"
                    />
                  </svg>
                  See All
                </ButtonBorder>
              </div>
            </div>
            <div className="grid md:grid-cols-3 mt-10 md:mt-[60px] gap-5 lg:gap-[30px]">
              {DiscoverNFTs.map((data, i) => {
                return (
                  <div key={i}>
                    <div className="overflow-hidden rounded-t-[20px] group">
                      <Image
                        src={data.DiscoverNFTsPic}
                        alt="Discover NFTs"
                        className="w-full transform transition-transform duration-500 group-hover:scale-105"
                      />
                    </div>
                    <div className="bg-[#3B3B3B] p-4 lg:pt-5 lg:pb-[25px] lg:px-[30px] rounded-b-[20px]">
                      <h5 className="text-[22px] md:text-lg lg:text-xl xl:text-[22px] font-semibold">
                        {data.DiscoverNFTsTitle}
                      </h5>
                      <div className="flex gap-3 mt-[5px] mb-[25px]">
                        <Image
                          src={data.DiscoverNFTsUser}
                          alt="Discover NFTs"
                          className="w-6 aspect-square"
                        />
                        <span className="font-['Space_Mono',monospace]">
                          {data.DiscoverNFTsUserName}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <div className="flex-1">
                          <span className="block text-sm text-[#858584] mb-2 leading-[normal] font-['Space_Mono',monospace]">
                            Price
                          </span>
                          <label className="font-['Space_Mono',monospace]">
                            {data.DiscoverNFTsPrice}
                          </label>
                        </div>
                        <div className="flex-1 text-right">
                          <span className="block text-sm text-[#858584] mb-2 leading-[normal] font-['Space_Mono',monospace]">
                            Highest Bid
                          </span>
                          <label className="font-['Space_Mono',monospace]">
                            {data.DiscoverNFTsBid}
                          </label>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
        <div className="bg-[url(/magic-mashrooms-bg.jpg)] bg-cover bg-center bg-no-repeat h-[600px] md:h-[640px]">
          <div className="max-w-[1082px] mx-auto px-[30px] md:px-4 h-full">
            <div className="h-full py-10 md:px-0 md:py-[60px] flex flex-col md:flex-row justify-end md:justify-start md:items-end">
              <div className="md:flex-1 mb-5 md:mb-0">
                <div className="inline-flex items-center gap-3 bg-[#3B3B3B] rounded-[20px] py-2.5 px-5">
                  <Image
                    src={TopCreatorsPic7}
                    alt="Shroomie"
                    className="w-6 aspect-square rounded-full"
                  />
                  <p>Shroomie</p>
                </div>
                <h2 className="text-4xl lg:text-[51px] font-semibold my-[30px]">
                  Magic Mashrooms
                </h2>
                <button className="py-3.5 lg:py-5 px-10 lg:px-[50px] flex items-center gap-3 cursor-pointer bg-white text-[#2B2B2B] lg:h-[60px] font-semibold rounded-[20px] leading-none transition">
                  <svg
                    width="20"
                    height="20"
                    viewBox="0 0 20 20"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      fillRule="evenodd"
                      clipRule="evenodd"
                      d="M2.83931 6.74556C4.3292 5.25567 6.66714 3.75 10 3.75C13.3329 3.75 15.6708 5.25567 17.1607 6.74556C17.9038 7.4887 18.4397 8.23076 18.7906 8.78809C18.9664 9.06724 19.0966 9.30146 19.184 9.4683C19.2277 9.55176 19.2608 9.61849 19.2835 9.66569C19.2949 9.6893 19.3037 9.70804 19.3099 9.72157L19.3174 9.7379L19.3197 9.74306L19.3206 9.74487L19.3209 9.74558C19.321 9.74588 19.3211 9.74616 18.75 10C19.3211 10.2538 19.321 10.2541 19.3209 10.2544L19.3206 10.2551L19.3197 10.2569L19.3174 10.2621L19.3099 10.2784C19.3037 10.292 19.2949 10.3107 19.2835 10.3343C19.2608 10.3815 19.2277 10.4482 19.184 10.5317C19.0966 10.6985 18.9664 10.9328 18.7906 11.2119C18.4397 11.7692 17.9038 12.5113 17.1607 13.2544C15.6708 14.7443 13.3329 16.25 10 16.25C6.66714 16.25 4.3292 14.7443 2.83931 13.2544C2.09617 12.5113 1.5603 11.7692 1.20939 11.2119C1.03362 10.9328 0.903373 10.6985 0.815984 10.5317C0.772267 10.4482 0.739205 10.3815 0.716476 10.3343C0.705109 10.3107 0.696319 10.292 0.690066 10.2784L0.682582 10.2621L0.680256 10.2569L0.679445 10.2551L0.679127 10.2544C0.678993 10.2541 0.678868 10.2538 1.25 10C0.678868 9.74616 0.678993 9.74588 0.679127 9.74558L0.679445 9.74487L0.680256 9.74306L0.682582 9.7379L0.690066 9.72157C0.696319 9.70804 0.705109 9.6893 0.716476 9.66569C0.739205 9.61849 0.772267 9.55176 0.815984 9.4683C0.903373 9.30146 1.03362 9.06724 1.20939 8.78809C1.5603 8.23076 2.09617 7.4887 2.83931 6.74556ZM1.25 10L0.678868 9.74616C0.607044 9.90777 0.607044 10.0922 0.678868 10.2538L1.25 10ZM1.94882 10C2.02235 10.1377 2.12794 10.3248 2.26718 10.5459C2.58033 11.0433 3.06008 11.7074 3.72319 12.3706C5.0458 13.6932 7.08286 15 10 15C12.9171 15 14.9542 13.6932 16.2768 12.3706C16.9399 11.7074 17.4197 11.0433 17.7328 10.5459C17.8721 10.3248 17.9777 10.1377 18.0512 10C17.9777 9.86227 17.8721 9.67524 17.7328 9.4541C17.4197 8.95674 16.9399 8.29255 16.2768 7.62944C14.9542 6.30683 12.9171 5 10 5C7.08286 5 5.0458 6.30683 3.72319 7.62944C3.06008 8.29255 2.58033 8.95674 2.26718 9.4541C2.12794 9.67524 2.02235 9.86227 1.94882 10ZM18.75 10L19.3211 10.2538C19.393 10.0922 19.393 9.90777 19.3211 9.74616L18.75 10Z"
                      fill="#A259FF"
                    />
                    <path
                      fillRule="evenodd"
                      clipRule="evenodd"
                      d="M10 7.5C8.61929 7.5 7.5 8.61929 7.5 10C7.5 11.3807 8.61929 12.5 10 12.5C11.3807 12.5 12.5 11.3807 12.5 10C12.5 8.61929 11.3807 7.5 10 7.5ZM6.25 10C6.25 7.92893 7.92893 6.25 10 6.25C12.0711 6.25 13.75 7.92893 13.75 10C13.75 12.0711 12.0711 13.75 10 13.75C7.92893 13.75 6.25 12.0711 6.25 10Z"
                      fill="#A259FF"
                    />
                  </svg>
                  See NFT
                </button>
              </div>
              <div className="flex-none">
                <AuctionTimer />
              </div>
            </div>
          </div>
        </div>
        <div className="max-w-[1082px] mx-auto px-[30px] md:px-4">
          <div className="py-10 md:py-12 xl:py-20">
            <div className="">
              <h3 className="text-[28px] md:text-3xl lg:text-[38px] font-semibold leading-[normal] capitalize">
                How it works
              </h3>
              <p className="md:text-lg lg:text-xl xl:text-[22px] mt-2.5 capitalize">
                Find out how to get started
              </p>
            </div>
            <div className="mt-10 md:mt-12 grid md:grid-cols-3 gap-5 lg:gap-[30px]">
              {HowItWorks.map((data, i) => {
                return (
                  <div
                    key={i}
                    className="bg-[#3B3B3B] p-5 md:pt-2.5 md:p-4 lg:p-5 xl:p-[30px] rounded-[20px] md:text-center flex items-center gap-5 md:block"
                  >
                    <Image
                      src={data.HowItWorksPic}
                      alt="How It Works"
                      className="md:mx-auto w-[100px] md:w-auto"
                    />
                    <div className="">
                      <h5 className="md:mt-5 mb-2.5 md:text-lg lg:text-xl xl:text-[22px] font-semibold leading-[normal]">
                        {data.HowItWorksTitle}
                      </h5>
                      <p className="text-xs md:text-sm lg:text-base">
                        {data.HowItWorksDisc}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
          <div className="pt-10 pb-12 lg:pb-20">
            <div className="md:bg-[#3B3B3B] md:p-10 lg:p-[60px] rounded-[20px] flex flex-col md:flex-row md:items-center gap-5 lg:gap-20">
              <div className="md:w-1/2 lg:w-auto lg:flex-1">
                <Image
                  src={JoinWeeklyDigest}
                  alt="Join our weekly digest"
                  className="rounded-[20px]"
                />
              </div>
              <div className="md:w-1/2 lg:w-auto lg:flex-1">
                <h3 className="text-[28px] lg:text-[38px] font-semibold capitalize">
                  Join our weekly digest
                </h3>
                <p className="lg:text-xl xl:text-[22px] mt-2.5 mb-10 capitalize">
                  Get exclusive promotions & updates straight to your inbox.
                </p>
                <div className="flex flex-col lg:flex-row lg:items-center lg:bg-white rounded-[20px] gap-4 lg:gap-0">
                  <input
                    type="text"
                    placeholder="Enter your email here"
                    className="flex-1 py-3 lg:py-0 px-5 bg-white lg:bg-transparent rounded-[20px] lg:rounded-none text-[#2B2B2B] outline-none placeholder:text-[#2B2B2B]"
                  />
                  <ButtonPurple className="px-6 lg:px-10 justify-center">
                    <svg
                      width="20"
                      height="20"
                      viewBox="0 0 20 20"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        fillRule="evenodd"
                        clipRule="evenodd"
                        d="M1.875 4.375C1.875 4.02982 2.15482 3.75 2.5 3.75H17.5C17.8452 3.75 18.125 4.02982 18.125 4.375V15C18.125 15.3315 17.9933 15.6495 17.7589 15.8839C17.5245 16.1183 17.2065 16.25 16.875 16.25H3.125C2.79348 16.25 2.47554 16.1183 2.24112 15.8839C2.0067 15.6495 1.875 15.3315 1.875 15V4.375ZM3.125 5V15H16.875V5H3.125Z"
                        fill="white"
                      />
                      <path
                        fillRule="evenodd"
                        clipRule="evenodd"
                        d="M2.03928 3.95268C2.27253 3.69823 2.66788 3.68104 2.92233 3.91428L10 10.4021L17.0777 3.91428C17.3321 3.68104 17.7275 3.69823 17.9607 3.95268C18.194 4.20713 18.1768 4.60248 17.9223 4.83573L10.4223 11.7107C10.1834 11.9298 9.81663 11.9298 9.57768 11.7107L2.07768 4.83573C1.82323 4.60248 1.80604 4.20713 2.03928 3.95268Z"
                        fill="white"
                      />
                    </svg>
                    Subscribe
                  </ButtonPurple>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
}
