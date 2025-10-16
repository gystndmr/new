import { Card, CardContent } from "@/components/ui/card";
import { Home, Mail, Phone } from "lucide-react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-gradient-to-br from-blue-50 via-gray-50 to-blue-100">
      <Card className="w-full max-w-md mx-4 bg-white shadow-xl">
        <CardContent className="pt-8 pb-8 text-center">
          <div className="mb-6">
            <div className="w-20 h-20 bg-blue-100 rounded-full mx-auto mb-4 flex items-center justify-center">
              <span className="text-blue-600 text-4xl">🔍</span>
            </div>
            <h1 className="text-2xl font-bold text-gray-900 mb-2">Page Not Found</h1>
            <p className="text-gray-600">
              The page you are looking for does not exist. Please return to the home page or contact us.
            </p>
          </div>

          <div className="space-y-3">
            <Link href="/">
              <Button className="w-full bg-blue-600 hover:bg-blue-700 text-white">
                <Home className="w-4 h-4 mr-2" />
                Return to Home
              </Button>
            </Link>
            
            <div className="text-center pt-4 border-t">
              <p className="text-sm text-gray-500 mb-3">Need Help?</p>
              <div className="space-y-2">
                <div className="flex items-center justify-center text-blue-600">
                  <Mail className="w-4 h-4 mr-2" />
                  <span className="font-semibold">info@getvisa.tr</span>
                </div>
                <div className="flex items-center justify-center text-blue-600">
                  <Phone className="w-4 h-4 mr-2" />
                  <span className="font-semibold">+90 (212) 123 4567</span>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
