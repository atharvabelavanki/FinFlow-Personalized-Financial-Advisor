import React, {useEffect, useState} from 'react';
import tempadvisor from '../assets/temp-advisor.webp'
import {Link} from 'react-router-dom'

const Template = () => {

    const text = "Advisor";
    const [displayedText, setDisplayedText] = useState("");
    const [index, setIndex] = useState(0);
    const [isDeleting, setIsDeleting] = useState(false);

    useEffect(() => {
        const typingSpeed = 100; // Typing speed (in ms)
        const deletingSpeed = 50; // Deleting speed (in ms)
        const pauseTime = 1000; // Pause before deleting (in ms)

        let timeout;

        if (!isDeleting && index < text.length) {
            // Typing effect
            timeout = setTimeout(() => {
                setDisplayedText((prev) => prev + text[index]);
                setIndex(index + 1);
            }, typingSpeed);
        } else if (isDeleting && index > 0) {
            // Deleting effect
            timeout = setTimeout(() => {
                setDisplayedText((prev) => prev.slice(0, -1));
                setIndex(index - 1);
            }, deletingSpeed);
        } else if (!isDeleting && index === text.length) {
            // Pause before deleting
            timeout = setTimeout(() => setIsDeleting(true), pauseTime);
        } else if (isDeleting && index === 0) {
            // Restart typing
            setIsDeleting(false);
        }

        return () => clearTimeout(timeout);
    }, [index, isDeleting]);

    return (
        <div className={'!p-[54px]'}>
            <div className={'!flex justify-around'}>
                <div>

                    <div className="text-8xl font-bold mt-3">
                        Personalized Financial
                        <div className="text-8xl font-bold">
                        {displayedText}
                        <span className="animate-blink">|</span> {/* Blinking Cursor */}
                    </div>
                    </div>
                    <div className={'!mt-10 font-medium text-xl'}>Financial Advisors is very much required for each and every individual to enable Financial planning in their lives, but hiring a Personal financial advisor is expensive and not affordable for everyone. A Virtual assistant acting as a Personalised Financial Advisor that gives advices about Investment, Wealth Management and Financial Services is needed.</div>
                </div>
                <div>
                    <img className={'w-550 !mt-10'} src={tempadvisor} alt={'Tempadvisor'}/>
                </div>
            </div>
            <div className="flex justify-center !gap-10 !space-x-4 !p-4 !mt-10">
                <Link to={'/login'}>
                    <button className="!flex !items-center !gap-2 !px-6 !py-3 !text-white !font-bold !bg-indigo-600 !rounded-full">
                        Sign in
                        <div className="!flex !justify-center !items-center">
                            <div className="!relative !w-2.5 !h-0.5 !bg-indigo-600 !transition !duration-200 group-hover:!bg-white">
                                <span className="!absolute !top-[-4px] !right-0 !border-r-2 !border-b-2 !border-white !w-2.5 !h-2.5 !rotate-[-45deg] !transition !duration-200"></span>
                            </div>
                        </div>
                    </button>
                </Link>
                <Link to={'/signup'}>
                    <button className="!flex !items-center !gap-2 !px-6 !py-3 !text-white !font-bold !bg-indigo-600 !rounded-full">
                        Sign up
                        <div className="!flex !justify-center !items-center">
                            <div className="!relative !w-2.5 !h-0.5 !bg-indigo-600 !transition !duration-200 group-hover:!bg-white">
                                <span className="!absolute !top-[-4px] !right-0 !border-r-2 !border-b-2 !border-white !w-2.5 !h-2.5 !rotate-[-45deg] !transition !duration-200"></span>
                            </div>
                        </div>
                    </button>
                </Link>
            </div>

        </div>
    );
};

export default Template;
