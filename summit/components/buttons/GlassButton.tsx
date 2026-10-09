"use client";

import Link from "next/link";
import ArrowIcon from "@/components/ui/ArrowIcon";
import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from "react";

// The full glass pill style, kept in one place so every instance matches the
// original hero button exactly. Layout-only classes (width, margins) are meant
// to be passed in via `className` per use rather than baked in here.
const BASE_CLASS =
    "inline-flex cursor-pointer items-center gap-[10px] rounded-full border border-glass-brd bg-glass px-[26px] py-[14px] font-sans text-[0.92rem] font-normal tracking-[0.04em] text-paper no-underline shadow-[inset_0_1px_0_rgba(255,255,255,0.22),inset_0_-1px_0_rgba(0,0,0,0.12),0_6px_22px_rgba(0,0,0,0.28)] backdrop-blur-[16px] backdrop-saturate-[1.6] transition-[background-color,transform] duration-300 hover:-translate-y-px hover:bg-[rgba(244,238,221,0.16)] focus-visible:outline-offset-[3px] focus-visible:[outline:2px_solid_var(--color-acid)] disabled:pointer-events-none disabled:opacity-50";


interface CommonProps {
    children: ReactNode;
    /** Show the trailing arrow. Defaults to true. */
    showArrow?: boolean;
    /** Extra classes appended after the base style (layout, width, overrides). */
    className?: string;
}

// Anchor variant: pass `href`. Accepts all normal <a> attributes.
type AnchorProps = CommonProps &
    Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "className" | "children"> & {
    href: string;
};

// Button variant: no `href`. Accepts all normal <button> attributes.
type ButtonProps = CommonProps &
    Omit<ButtonHTMLAttributes<HTMLButtonElement>, "className" | "children"> & {
    href?: undefined;
};

type GlassButtonProps = AnchorProps | ButtonProps;

/**
 * Reusable glass pill.
 *   <GlassButton href="#contact">Contact us</GlassButton>
 *   <GlassButton onClick={openMenu} showArrow={false}>Menu</GlassButton>
 *   <GlassButton type="submit" className="w-full justify-center">Submit</GlassButton>
 */
export default function GlassButton({
                                        children,
                                        showArrow = true,
                                        className,
                                        ...rest
                                    }: GlassButtonProps) {
    const classes = className ? `${BASE_CLASS} ${className}` : BASE_CLASS;

    const content = (
        <>
            {children}
            {showArrow && <ArrowIcon />}
        </>
    );

    if ("href" in rest && rest.href !== undefined) {
        const anchorProps = rest as AnchorProps;
        // Internal pages go through next/link: client-side navigation, straight to any #hash.
        if (anchorProps.href.startsWith("/") && !anchorProps.href.startsWith("//")) {
            return (
                <Link className={classes} {...anchorProps}>
                    {content}
                </Link>
            );
        }
        return (
            <a className={classes} {...anchorProps}>
                {content}
            </a>
        );
    }

    const buttonProps = rest as ButtonProps;
    return (
        <button className={classes} type={buttonProps.type ?? "button"} {...buttonProps}>
            {content}
        </button>
    );
}
