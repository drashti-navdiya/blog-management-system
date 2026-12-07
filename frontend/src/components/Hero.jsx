function Hero() {
    return (
        <section id="home" className="bg-gray-900 px-6 py-20 text-white">
            <div className="mx-auto max-w-5xl text-center">
                <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-purple-400">
                    Welcome to BlogSpace
                </p>

                <h1 className="mx-auto max-w-3xl text-4xl font-bold leading-tight md:text-5xl">
                    Ideas, stories &amp; insights that matter.
                </h1>

                <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-gray-300 md:text-lg">
                    Explore inspiring stories, useful knowledge and fresh perspectives across topics that make everyday life better.
                </p>

                <button
                    type="button"
                    onClick={() =>
                        document
                            .getElementById("categories")
                            ?.scrollIntoView({ behavior: "smooth" })
                    }
                    className="mt-8 rounded-lg bg-purple-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-purple-700"
                >
                    Explore Categories
                </button>
            </div>
        </section>
    );
}

export default Hero;
