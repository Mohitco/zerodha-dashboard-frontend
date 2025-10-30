import React from "react";

export default function Settings() {
  return (
    <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-md">
      <h1 className="text-2xl font-semibold mb-4">Account Settings</h1>
      <p className="text-gray-600 dark:text-gray-300 mb-6">
        Manage your Zerodha account preferences, security, and notifications.
      </p>

      <div className="space-y-4">
        <div className="p-4 bg-gray-100 dark:bg-gray-700 rounded-lg">
          <h2 className="font-semibold mb-2">Personal Information</h2>
          <p>Name: Aadarsh</p>
          <p>Email: aadarsh@example.com</p>
          <p>Phone: +91 9876543210</p>
        </div>

        <div className="p-4 bg-gray-100 dark:bg-gray-700 rounded-lg">
          <h2 className="font-semibold mb-2">Security</h2>
          <p>Password: ********</p>
          <button className="text-blue-500 hover:underline">Change Password</button>
        </div>

        <div className="p-4 bg-gray-100 dark:bg-gray-700 rounded-lg">
          <h2 className="font-semibold mb-2">Notification Preferences</h2>
          <label className="flex items-center space-x-2">
            <input type="checkbox" defaultChecked className="accent-blue-500" />
            <span>Email Alerts</span>
          </label>
          <label className="flex items-center space-x-2">
            <input type="checkbox" defaultChecked className="accent-blue-500" />
            <span>SMS Alerts</span>
          </label>
        </div>
      </div>
    </div>
  );
}
