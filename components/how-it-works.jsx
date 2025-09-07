import { Calendar, Car, MapPin } from "lucide-react";

export function HowItWorks() {
  return (
    <section
      id="how-it-works"
      className="rentify-section bg-gradient-subtle dark:bg-neutral-950"
    >
      <div className="rentify-container">
        <div className="text-center mb-20">
          <div className="inline-flex items-center px-4 py-2 bg-secondary/10 dark:bg-secondary/20 rounded-full text-secondary font-semibold text-sm mb-6">
            🚗 How It Works
          </div>
          <h2 className="rentify-heading rentify-text-gradient mb-6">
            Get on the Road in Just 4 Simple Steps
          </h2>
          <p className="rentify-subheading">
            Our streamlined process makes it easy to find and book the perfect
            car for your needs
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-10">
          {/* Step 1 */}
          <div
            className="group text-center animate-fade-in-up"
            style={{ animationDelay: "0.1s" }}
          >
            <div className="relative mb-8">
              <div className="w-20 h-20 mx-auto bg-gradient-to-br from-primary/10 to-primary/20 dark:from-primary/20 dark:to-primary/30 rounded-3xl flex items-center justify-center group-hover:scale-110 group-hover:rotate-3 transition-all duration-500 shadow-lg">
                <MapPin className="h-10 w-10 text-primary group-hover:scale-110 transition-transform duration-300" />
              </div>
              <div className="absolute -top-2 -right-2 w-8 h-8 bg-primary text-white rounded-full flex items-center justify-center text-sm font-bold">
                01
              </div>
            </div>
            <h3 className="text-2xl font-bold mb-4 text-neutral-900 dark:text-neutral-100 group-hover:text-primary transition-colors duration-300">
              Browse Cars
            </h3>
            <p className="text-neutral-600 dark:text-neutral-300 text-lg leading-relaxed">
              Find the perfect car from our extensive collection
            </p>
            <div className="mt-6 h-1 w-0 bg-gradient-primary rounded-full mx-auto group-hover:w-16 transition-all duration-500"></div>
          </div>

          {/* Step 2 */}
          <div
            className="group text-center animate-fade-in-up"
            style={{ animationDelay: "0.2s" }}
          >
            <div className="relative mb-8">
              <div className="w-20 h-20 mx-auto bg-gradient-to-br from-secondary/10 to-secondary/20 dark:from-secondary/20 dark:to-secondary/30 rounded-3xl flex items-center justify-center group-hover:scale-110 group-hover:rotate-3 transition-all duration-500 shadow-lg">
                <Calendar className="h-10 w-10 text-secondary group-hover:scale-110 transition-transform duration-300" />
              </div>
              <div className="absolute -top-2 -right-2 w-8 h-8 bg-secondary text-white rounded-full flex items-center justify-center text-sm font-bold">
                02
              </div>
            </div>
            <h3 className="text-2xl font-bold mb-4 text-neutral-900 dark:text-neutral-100 group-hover:text-secondary transition-colors duration-300">
              Book & Pay
            </h3>
            <p className="text-neutral-600 dark:text-neutral-300 text-lg leading-relaxed">
              Secure booking with our trusted payment system
            </p>
            <div className="mt-6 h-1 w-0 bg-gradient-secondary rounded-full mx-auto group-hover:w-16 transition-all duration-500"></div>
          </div>

          {/* Step 3 */}
          <div
            className="group text-center animate-fade-in-up"
            style={{ animationDelay: "0.3s" }}
          >
            <div className="relative mb-8">
              <div className="w-20 h-20 mx-auto bg-gradient-to-br from-accent/10 to-accent/20 dark:from-accent/20 dark:to-accent/30 rounded-3xl flex items-center justify-center group-hover:scale-110 group-hover:rotate-3 transition-all duration-500 shadow-lg">
                <Car className="h-10 w-10 text-accent group-hover:scale-110 transition-transform duration-300" />
              </div>
              <div className="absolute -top-2 -right-2 w-8 h-8 bg-accent text-white rounded-full flex items-center justify-center text-sm font-bold">
                03
              </div>
            </div>
            <h3 className="text-2xl font-bold mb-4 text-neutral-900 dark:text-neutral-100 group-hover:text-accent transition-colors duration-300">
              Confirm Pickup
            </h3>
            <p className="text-neutral-600 dark:text-neutral-300 text-lg leading-relaxed">
              Verify your booking via email notification
            </p>
            <div className="mt-6 h-1 w-0 bg-gradient-accent rounded-full mx-auto group-hover:w-16 transition-all duration-500"></div>
          </div>

          {/* Step 4 */}
          <div
            className="group text-center animate-fade-in-up"
            style={{ animationDelay: "0.4s" }}
          >
            <div className="relative mb-8">
              <div className="w-20 h-20 mx-auto bg-gradient-to-br from-primary/10 to-secondary/10 dark:from-primary/20 dark:to-secondary/20 rounded-3xl flex items-center justify-center group-hover:scale-110 group-hover:rotate-3 transition-all duration-500 shadow-lg">
                <span className="text-3xl group-hover:scale-110 transition-transform duration-300">
                  🚗
                </span>
              </div>
              <div className="absolute -top-2 -right-2 w-8 h-8 bg-gradient-to-r from-primary to-secondary text-white rounded-full flex items-center justify-center text-sm font-bold">
                04
              </div>
            </div>
            <h3 className="text-2xl font-bold mb-4 text-neutral-900 dark:text-neutral-100 group-hover:text-primary transition-colors duration-300">
              Enjoy the Ride
            </h3>
            <p className="text-neutral-600 dark:text-neutral-300 text-lg leading-relaxed">
              Pick up your car and hit the road for your amazing journey
            </p>
            <div className="mt-6 h-1 w-0 bg-gradient-primary rounded-full mx-auto group-hover:w-16 transition-all duration-500"></div>
          </div>
        </div>
        <div className="mt-16 relative">
          <div className="absolute inset-0 bg-gradient-to-r from-primary/5 to-secondary/5 rounded-xl dark:from-primary/10 dark:to-secondary/10" />
          <div className="relative p-8 md:p-12 rounded-xl border border-neutral-200 dark:border-neutral-800">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
              <div>
                <h3 className="text-2xl font-bold mb-4 text-neutral-900 dark:text-neutral-50">
                  Ready to start your journey?
                </h3>
                <p className="text-neutral-600 mb-6 dark:text-neutral-300">
                  Join thousands of satisfied customers who have experienced our
                  seamless car rental service.
                </p>
                <div className="flex flex-wrap gap-4">
                  <div className="flex items-center">
                    <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center mr-3 dark:bg-primary/20">
                      <span className="font-bold text-primary">1M+</span>
                    </div>
                    <span className="text-sm text-neutral-600 dark:text-neutral-300">
                      Happy Customers
                    </span>
                  </div>
                  <div className="flex items-center">
                    <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center mr-3 dark:bg-primary/20">
                      <span className="font-bold text-primary">500+</span>
                    </div>
                    <span className="text-sm text-neutral-600 dark:text-neutral-300">
                      Cities Covered
                    </span>
                  </div>
                  <div className="flex items-center">
                    <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center mr-3 dark:bg-primary/20">
                      <span className="font-bold text-primary">24/7</span>
                    </div>
                    <span className="text-sm text-neutral-600 dark:text-neutral-300">
                      Customer Support
                    </span>
                  </div>
                </div>
              </div>
              <div className="bg-white p-6 rounded-lg shadow-lg dark:bg-neutral-900">
                <h4 className="font-semibold mb-4 text-neutral-900 dark:text-neutral-50">
                  Popular Searches
                </h4>
                <div className="space-y-3">
                  <div className="flex items-center p-3 bg-neutral-50 rounded-md dark:bg-neutral-800">
                    <Car className="h-5 w-5 text-primary mr-3" />
                    <span className="text-neutral-700 dark:text-neutral-200">
                      SUVs in Lagos
                    </span>
                  </div>
                  <div className="flex items-center p-3 bg-neutral-50 rounded-md dark:bg-neutral-800">
                    <Car className="h-5 w-5 text-primary mr-3" />
                    <span className="text-neutral-700 dark:text-neutral-200">
                      Luxury cars in Abuja
                    </span>
                  </div>
                  <div className="flex items-center p-3 bg-neutral-50 rounded-md dark:bg-neutral-800">
                    <Car className="h-5 w-5 text-primary mr-3" />
                    <span className="text-neutral-700 dark:text-neutral-200">
                      Electric vehicles in Port Harcourt
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
