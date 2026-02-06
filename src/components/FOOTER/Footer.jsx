import React from 'react';
import logo from '../../assets/react.svg'; // Update path to your logo image

const Footer = () => {
	return (
		<footer className="bg-gray-900 text-gray-100 py-10 px-4 mt-10">
			<div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-5 gap-8 items-start">
				{/* Logo column */}
				<div className="flex flex-col items-center md:items-start">
					<img src={logo} alt="Logo" className="w-20 h-20 mb-4" />
					<span className="font-bold text-lg">Logistic Co.</span>
				</div>
				{/* Column 2 */}
				<div>
					<h3 className="font-semibold mb-3">Company</h3>
					<ul className="space-y-2">
						<li><a href="#about" className="hover:text-green-400">About Us</a></li>
						<li><a href="#services" className="hover:text-green-400">Services</a></li>
						<li><a href="#careers" className="hover:text-green-400">Careers</a></li>
						<li><a href="#blog" className="hover:text-green-400">Blog</a></li>
					</ul>
				</div>
				{/* Column 3 */}
				<div>
					<h3 className="font-semibold mb-3">Support</h3>
					<ul className="space-y-2">
						<li><a href="#contact" className="hover:text-green-400">Contact</a></li>
						<li><a href="#faq" className="hover:text-green-400">FAQ</a></li>
						<li><a href="#tracking" className="hover:text-green-400">Tracking</a></li>
						<li><a href="#help" className="hover:text-green-400">Help Center</a></li>
					</ul>
				</div>
				{/* Column 4 */}
				<div>
					<h3 className="font-semibold mb-3">Legal</h3>
					<ul className="space-y-2">
						<li><a href="#privacy" className="hover:text-green-400">Privacy Policy</a></li>
						<li><a href="#terms" className="hover:text-green-400">Terms of Service</a></li>
						<li><a href="#cookies" className="hover:text-green-400">Cookies</a></li>
						<li><a href="#security" className="hover:text-green-400">Security</a></li>
					</ul>
				</div>
				{/* Column 5 */}
				<div>
					<h3 className="font-semibold mb-3">Follow Us</h3>
					<ul className="space-y-2">
						<li><a href="#facebook" className="hover:text-green-400">Facebook</a></li>
						<li><a href="#twitter" className="hover:text-green-400">Twitter</a></li>
						<li><a href="#linkedin" className="hover:text-green-400">LinkedIn</a></li>
						<li><a href="#instagram" className="hover:text-green-400">Instagram</a></li>
					</ul>
				</div>
			</div>
			<div className="text-center text-xs text-gray-400 mt-8">
				&copy; {new Date().getFullYear()} Logistic Co. All rights reserved.
			</div>
		</footer>
	);
};

export default Footer;