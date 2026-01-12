import React from "react";
import '../../styles/MapLocation.css'
const MapLocation = () => {
    return (
        <div className="mapParent">
            <iframe src="https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d3294.097607541222!2d80.171147!3d13.0913037!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a52637f9439075f%3A0x5bcc37f877e2dfe7!2sI%20MAX%20LASER!5e1!3m2!1sen!2sin!4v1758792280555!5m2!1sen!2sin" height="100%" width="100%"
                style={{ border: 0 }} loading="lazy"
                title="IMax Laser Location"></iframe>

        </div>
    );
};

export default MapLocation;
