import React from "react";
import { AcademicCapIcon, BuildingOfficeIcon } from "@heroicons/react/24/solid";

function Resume() {
  return (
    <div>
      <div className="flex flex-col  max-w-4xl mx-auto">
    <a className="font-mono py-2 text-teal-700 hover:bg-teal-500 hover:text-white" href="https://www.linkedin.com/in/solveig-utheim-aune-3705341a1/" target="_blank" rel="noopener noreferrer">LinkedIn Profile</a>
        <p className="font-mono text-2xl py-2"> Education and Experience </p>
        <div className="flex flex-col my-8">
          <AcademicCapIcon className="h-12 w-12 text-gray-800 place-self-end mx-36" />
          <p className="font-mono mx-12 text-right">
            MSc in Computer Technology @ NTNU
            <br />
            2024
            <br />
            ---
          </p>
        </div>
        <div className="flex flex-col my-8">
          <AcademicCapIcon className="h-12 w-12 text-gray-800 place-self-end mx-36" />
          <p className="font-mono mx-12 text-right">
            Strykejernet Kunstskole
            <br />
            2025
            <br />
            ---
          </p>
        </div>
        <div className="flex flex-col my-8">
          <BuildingOfficeIcon className="h-12 w-12 text-gray-800 place-self-end mx-36" />
          <p className="font-mono mx-12 text-right">
            Backend Developer @ Tise AS
            <br />
            2025 -
            <br />
            ---
          </p>
        </div>
        <div>
          <p className="font-mono mx-12 mt-12 text-left text-lg">
            {" "}
            Internships <br /> ---
          </p>
          <p className="font-mono mx-12 my-4 text-left">
            {" "}
            Software Developer (Consultant) Internship <br />
            NoA Ignite <br />
            2023
          </p>
          <p className="font-mono mx-12 my-4 text-left">
            Software Engineer Internship <br />
            Hyre <br />
            2022
          </p>
          <p className="font-mono mx-12 my-4 text-left">
            Digitalization Engineer Internship <br /> OKEA <br /> 2021
          </p>
        </div>
      </div>
    </div>
  );
}

export default Resume;
    