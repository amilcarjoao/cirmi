// Allow importing global CSS files without TS errors from TS 5.5 side-effect checks
declare module "*.css";

// Fallback to unblock JSX typing in editors when React types aren't picked up
declare global {
	namespace JSX {
		// Allow any intrinsic HTML element to avoid false-positive 'IntrinsicElements' errors
		interface IntrinsicElements {
			[elemName: string]: any;
		}
	}
}

// Fallback for react-dom typings if editor doesn't resolve them
declare module "react-dom" {
	export const createPortal: (children: any, container: any) => any;
}
