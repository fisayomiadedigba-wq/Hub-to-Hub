import { Link } from 'react-router'

const helpContent = {
  admin: {
    title: 'Admin Dashboard Help',
    sections: [
      {
        title: 'Overview',
        content: 'The Admin dashboard provides a comprehensive view of your logistics operations, including user analytics, revenue tracking, and system-wide metrics.'
      },
      {
        title: 'Analytics',
        content: 'View total sign-ups, paid users, and subscribed users. Track revenue trends over time with visual charts.'
      },
      {
        title: 'Audit Logs',
        content: 'Monitor all system activities including user actions, parcel movements, and administrative changes for security and compliance.'
      },
      {
        title: 'Reports',
        content: 'Export analytics data as CSV or JSON files for external analysis and reporting.'
      }
    ]
  },
  manager: {
    title: 'Manager Dashboard Help',
    sections: [
      {
        title: 'Branch Management',
        content: 'Oversee all branch locations, view their performance metrics, and manage branch-specific operations.'
      },
      {
        title: 'Staff Management',
        content: 'Assign roles (Counter, Manager) to staff members and manage their branch assignments.'
      },
      {
        title: 'Bulk Operations',
        content: 'Perform multiple staff assignments or role changes at once to save time.'
      },
      {
        title: 'Search',
        content: 'Quickly find staff members or branches using the search functionality.'
      }
    ]
  },
  vendor: {
    title: 'Vendor Dashboard Help',
    sections: [
      {
        title: 'Parcel Tracking',
        content: 'Track all your parcels in real-time. View their current status, location, and estimated delivery times.'
      },
      {
        title: 'Subscription Plans',
        content: 'Choose from Starter (₦15,000), Professional (₦45,000), or Enterprise (₦120,000) plans based on your volume needs.'
      },
      {
        title: 'Search Parcels',
        content: 'Use the search bar to quickly find specific parcels by tracking number or recipient name.'
      },
      {
        title: 'Parcel History',
        content: 'View the complete timeline of each parcel\'s journey from receipt to delivery.'
      }
    ]
  },
  counter: {
    title: 'Store Counter Help',
    sections: [
      {
        title: 'Receive Parcels',
        content: 'Register incoming parcels by entering recipient name, shelf location, and pickup fee.'
      },
      {
        title: 'Parcel Pickup',
        content: 'Verify and release parcels to recipients. Use QR/barcode scanning for faster processing.'
      },
      {
        title: 'Activity Log',
        content: 'View all recent activities at your branch including parcel receipts and handovers.'
      },
      {
        title: 'QR/Barcode Scanning',
        content: 'Use the camera to scan parcel codes for quick lookup and verification.'
      }
    ]
  }
}

interface HelpProps {
  role?: 'admin' | 'manager' | 'vendor' | 'counter'
}

export default function Help({ role = 'vendor' }: HelpProps) {
  const content = helpContent[role]

  return (
    <div className="min-h-dvh bg-gray-50 dark:bg-gray-900 p-4 md:p-8">
      <div className="max-w-3xl mx-auto">
        <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg overflow-hidden">
          <div className="bg-gradient-to-r from-emerald-500 to-teal-600 p-6 md:p-8">
            <h1 className="text-2xl md:text-3xl font-bold text-white">{content.title}</h1>
            <p className="text-emerald-100 mt-1">Guide to using your dashboard</p>
          </div>

          <div className="p-6 md:p-8 space-y-8">
            {content.sections.map((section, index) => (
              <div key={index}>
                <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">
                  {section.title}
                </h2>
                <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                  {section.content}
                </p>
              </div>
            ))}

            <div className="pt-6 border-t border-gray-200 dark:border-gray-700">
              <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">
                Need More Help?
              </h2>
              <p className="text-gray-600 dark:text-gray-400 mb-4">
                If you need additional assistance, please contact our support team.
              </p>
              <Link
                to="/contact"
                className="inline-block bg-emerald-600 hover:bg-emerald-700 text-white font-semibold py-2 px-4 rounded-lg transition-colors"
              >
                Contact Support
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
