# Big Eight Luxury Supercars Dubai - Dynamic Website

A modern, dynamic luxury car rental website built with PHP, Bootstrap 5, and Google OAuth authentication. Features a comprehensive admin panel for managing cars, brands, categories, and bookings.

## Features

### 🚗 **Dynamic Homepage**
- Responsive design with modern UI/UX
- Dynamic car listings from database
- Flash sale and exclusive collection sections
- Interactive booking form
- Google OAuth integration for user authentication

### 👑 **Admin Panel**
- Secure admin authentication (Google OAuth + Manual login)
- Dashboard with statistics and recent bookings
- Complete CRUD operations for:
  - Cars management
  - Brand management
  - Category management
  - Booking management
- Real-time data updates

### 🔐 **Security Features**
- SHA512 password hashing for admin accounts
- Google OAuth 2.0 authentication
- Session management
- Input sanitization and validation
- SQL injection protection with prepared statements

### 📱 **Responsive Design**
- Mobile-first approach
- Bootstrap 5 framework
- Modern gradient designs
- Smooth animations and transitions

## Installation & Setup

### Prerequisites
- PHP 7.4 or higher
- MySQL 5.7 or higher
- Web server (Apache/Nginx)
- Composer (optional, for future enhancements)

### 1. Database Setup

1. Create a MySQL database:
```sql
CREATE DATABASE luxury_cars_db;
```

2. Import the database schema:
```bash
mysql -u root -p luxury_cars_db < config/init.sql
```

### 2. Configuration

1. Update database credentials in `config/database.php`:
```php
define('DB_HOST', 'localhost');
define('DB_NAME', 'luxury_cars_db');
define('DB_USER', 'your_username');
define('DB_PASS', 'your_password');
```

2. Set up Google OAuth:
   - Go to [Google Cloud Console](https://console.cloud.google.com/)
   - Create a new project or select existing one
   - Enable Google+ API
   - Create OAuth 2.0 credentials
   - Update `config/database.php` with your credentials:
   ```php
   define('GOOGLE_CLIENT_ID', 'your_google_client_id');
   define('GOOGLE_CLIENT_SECRET', 'your_google_client_secret');
   ```

3. Update base URL in `config/database.php`:
```php
define('BASE_URL', 'http://your-domain.com/dubai/');
```

### 3. File Permissions

Ensure proper file permissions:
```bash
chmod 755 -R .
chmod 777 -R uploads/ (if you plan to add file uploads)
```

### 4. Web Server Configuration

#### Apache (.htaccess)
Create `.htaccess` in the root directory:
```apache
RewriteEngine On
RewriteCond %{REQUEST_FILENAME} !-f
RewriteCond %{REQUEST_FILENAME} !-d
RewriteRule ^(.*)$ index.php [QSA,L]
```

#### Nginx
Add to your server block:
```nginx
location / {
    try_files $uri $uri/ /index.php?$query_string;
}
```

## Default Admin Credentials

- **Username:** admin
- **Password:** admin123

*Note: Change these credentials after first login for security.*

## Project Structure

```
dubai/
├── admin/                  # Admin panel files
│   ├── dashboard.php      # Admin dashboard
│   ├── cars.php          # Car management
│   ├── brands.php        # Brand management
│   ├── categories.php    # Category management
│   └── login.php         # Admin login page
├── auth/                  # Authentication files
│   ├── google_login.php  # Google OAuth login
│   ├── google_callback.php # Google OAuth callback
│   └── logout.php        # Logout functionality
├── config/               # Configuration files
│   ├── database.php     # Database configuration
│   └── init.sql         # Database schema
├── includes/            # Utility files
│   └── functions.php    # Helper functions
├── assets/              # Static assets (create this folder)
│   ├── images/         # Images
│   ├── css/           # Custom CSS
│   └── js/            # Custom JavaScript
├── index.php           # Main homepage
└── README.md          # This file
```

## Usage

### For Users
1. Visit the homepage
2. Browse available cars
3. Use Google login for personalized experience
4. Submit booking requests through the form

### For Admins
1. Access admin panel: `yoursite.com/admin/login.php`
2. Login with Google OAuth or manual credentials
3. Manage cars, brands, and categories
4. View and manage bookings

## API Endpoints

### Authentication
- `GET /auth/google_login.php` - Initiate Google OAuth
- `GET /auth/google_callback.php` - Handle Google OAuth callback
- `GET /auth/logout.php` - Logout user

### Admin Panel
- `GET /admin/login.php` - Admin login page
- `GET /admin/dashboard.php` - Admin dashboard
- `GET /admin/cars.php` - Car management
- `GET /admin/brands.php` - Brand management
- `GET /admin/categories.php` - Category management

## Database Schema

### Tables
- `users` - User accounts (Google OAuth)
- `admin_users` - Admin accounts (manual login)
- `car_brands` - Car brand information
- `car_categories` - Car category information
- `cars` - Car listings
- `bookings` - Booking requests

## Customization

### Adding New Car Features
1. Update database schema in `config/init.sql`
2. Modify car management forms in `admin/cars.php`
3. Update homepage display in `index.php`

### Styling
- Modify CSS in the `<style>` sections of each file
- Add custom CSS files in `assets/css/`
- Update Bootstrap theme variables

### Functionality
- Add new functions in `includes/functions.php`
- Create new admin pages following the existing pattern
- Implement additional API endpoints as needed

## Security Considerations

1. **Change default admin credentials** immediately
2. **Use HTTPS** in production
3. **Regular database backups**
4. **Update dependencies** regularly
5. **Validate all user inputs**
6. **Use environment variables** for sensitive data

## Troubleshooting

### Common Issues

1. **Google OAuth not working:**
   - Check client ID and secret
   - Verify redirect URI matches exactly
   - Ensure Google+ API is enabled

2. **Database connection failed:**
   - Verify database credentials
   - Check MySQL service is running
   - Ensure database exists

3. **Images not loading:**
   - Check file paths
   - Verify image URLs are accessible
   - Update base URL configuration

### Error Logs
Check PHP error logs for detailed error information:
```bash
tail -f /var/log/apache2/error.log
# or
tail -f /var/log/nginx/error.log
```

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is licensed under the MIT License - see the LICENSE file for details.

## Support

For support and questions:
- Email: Info@big8.com
- Phone: +971 56 526 6295

## Changelog

### Version 1.0.0
- Initial release
- Google OAuth integration
- Admin panel with CRUD operations
- Responsive design
- Dynamic homepage
- SHA512 password hashing
