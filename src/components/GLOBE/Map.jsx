import React, { useState } from 'react';

const Map = () => {
	const [location, setLocation] = useState(null);
	const [error, setError] = useState(null);

	const handleShareLocation = () => {
		if (!navigator.geolocation) {
			setError('Geolocation is not supported by your browser.');
			return;
		}
		navigator.geolocation.getCurrentPosition(
			(position) => {
				setLocation({
					lat: position.coords.latitude,
					lng: position.coords.longitude,
				});
				setError(null);
			},
			(err) => {
				setError('Unable to retrieve your location.');
			}
		);
	};

	return (
		<div className="w-full h-auto rounded-lg overflow-hidden shadow-lg my-8 flex flex-col items-center">
			<div className="w-full h-96 md:h-[500px] mb-4">
				<iframe
					title="Google Map"
					src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3151.835434509374!2d144.9537363153169!3d-37.816279779751554!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x6ad65d43f1f6e6fb%3A0x5045675218ce6e0!2sMelbourne%20VIC%2C%20Australia!5e0!3m2!1sen!2sus!4v1633072800000!5m2!1sen!2sus"
					width="100%"
					height="100%"
					style={{ border: 0 }}
					allowFullScreen=""
					loading="lazy"
					referrerPolicy="no-referrer-when-downgrade"
				></iframe>
			</div>
			<button
				onClick={handleShareLocation}
				className="bg-green-700 hover:bg-green-800 text-white font-semibold py-2 px-6 rounded-full transition-all mb-2 cursor-pointer"
			>
				Share My Instant Location
			</button>
			{location && (
				<div className="mt-2 text-center">
					<a
						href={'https://www.google.com/maps?q=${location.lat},${location.lng}'}
						target="_blank"
						rel="noopener noreferrer"
						className="text-blue-500 underline"
					>
						View My Location on Google Maps
					</a>
				</div>
			)}
			{error && <div className="text-red-500 mt-2">{error}</div>}
		</div>
	);
};

export default Map;