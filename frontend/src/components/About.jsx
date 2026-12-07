function About() {
    return (
        <section
            id="about"
            className="border-t border-gray-200 bg-white px-6 py-16"
        >
            <div className="mx-auto max-w-4xl text-center">
                <p className="mb-2 text-sm font-semibold uppercase tracking-widest text-purple-600">
                    About BlogSpace
                </p>

                <h2 className="text-3xl font-bold text-gray-900">
                    A place for ideas and inspiration
                </h2>

                <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-gray-600 md:text-lg">
                    BlogSpace is a platform where readers can explore interesting topics, discover new ideas, and learn something valuable through stories, knowledge, and experiences.
                </p>
            </div>
        </section>
    );
}

export default About;
